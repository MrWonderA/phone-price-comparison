/**
 * 京东价格抓取脚本
 * 调用京东公开价格接口获取最新价格，更新 data.js
 *
 * 接口：https://p.3.cn/prices/mgets?skuIds=J_{skuId}
 * 返回：[{"id":"J_100358752580","p":"3299.00","m":"3999.00"}]
 *
 * 完全免费，无需 API Key
 */

import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DATA_PATH = path.resolve(__dirname, "../js/data.js");

/**
 * 从 data.js 中提取所有手机对象（基于正则，不依赖 eval）
 */
function extractPhones(source) {
  const phones = [];
  const regex = /id:\s*(\d+)[\s\S]*?jdSkuId:\s*(\d+)/g;
  let match;
  while ((match = regex.exec(source)) !== null) {
    phones.push({
      id: parseInt(match[1]),
      jdSkuId: parseInt(match[2]),
    });
  }
  return phones;
}

/**
 * 调用京东公开价格接口
 * @param {number} skuId - 京东商品编号
 * @returns {{ p: number|null, m: number|null }}
 */
async function fetchPrice(skuId) {
  const url = `https://p.3.cn/prices/mgets?skuIds=J_${skuId}&type=1`;
  try {
    const res = await fetch(url, {
      headers: { "User-Agent": "Mozilla/5.0 (compatible; PriceBot/1.0)" },
      signal: AbortSignal.timeout(8000),
    });
    if (!res.ok) return { p: null, m: null };
    const text = await res.text();

    // 解析 JSONP
    const jsonMatch = text.match(/\[.*?\]/);
    if (!jsonMatch) return { p: null, m: null };

    const data = JSON.parse(jsonMatch[0]);
    if (!data || !data[0]) return { p: null, m: null };

    const p = parseFloat(data[0].p);
    const m = parseFloat(data[0].m);
    return {
      p: isNaN(p) ? null : p,
      m: isNaN(m) ? null : m,
    };
  } catch (err) {
    console.error(`  [SKU ${skuId}] 请求失败: ${err.message}`);
    return { p: null, m: null };
  }
}

/**
 * 更新 data.js 中的价格
 */
function updatePrices(source, updates) {
  let result = source;
  let successCount = 0;

  for (const { id, price, marketPrice } of updates) {
    if (price === null) continue;

    // 更新 price (首次出现)
    const priceRegex = new RegExp(
      `(id:\\s*${id}[\\s\\S]*?price:\\s*)\\d+`,
      "g"
    );
    result = result.replace(priceRegex, (match) => {
      const before = match.match(/(.*price:\s*)/);
      return before ? before[1] + price : match;
    });

    // 更新 marketPrice
    if (marketPrice !== null) {
      const mpRegex = new RegExp(
        `(id:\\s*${id}[\\s\\S]*?marketPrice:\\s*)\\d+`,
        "g"
      );
      result = result.replace(mpRegex, (match) => {
        const before = match.match(/(.*marketPrice:\s*)/);
        return before ? before[1] + marketPrice : match;
      });
    }

    successCount++;
  }

  return { result, successCount };
}

async function main() {
  console.log("📱 开始抓取京东价格...\n");

  const source = fs.readFileSync(DATA_PATH, "utf-8");
  const phones = extractPhones(source);

  if (phones.length === 0) {
    console.log("⚠️ 未找到任何手机数据");
    return;
  }

  console.log(`共发现 ${phones.length} 款手机\n`);

  // 批量获取价格（控制并发数）
  const BATCH_SIZE = 5;
  const updates = [];

  for (let i = 0; i < phones.length; i += BATCH_SIZE) {
    const batch = phones.slice(i, i + BATCH_SIZE);
    const results = await Promise.all(
      batch.map((phone) =>
        fetchPrice(phone.jdSkuId).then((res) => ({
          id: phone.id,
          price: res.p,
          marketPrice: res.m,
        }))
      )
    );

    for (const r of results) {
      const phone = phones.find((p) => p.id === r.id);
      if (r.price !== null) {
        console.log(
          `  ✅ [ID ${r.id}] SKU ${phone.jdSkuId} → ¥${r.price}` +
            (r.marketPrice ? ` (原价 ¥${r.marketPrice})` : "")
        );
      } else {
        console.log(`  ⚠️  [ID ${r.id}] SKU ${phone.jdSkuId} → 获取失败`);
      }
      updates.push(r);
    }

    // 间隔避免请求过快
    if (i + BATCH_SIZE < phones.length) {
      await new Promise((r) => setTimeout(r, 1000));
    }
  }

  // 更新文件
  const { result, successCount } = updatePrices(source, updates);
  fs.writeFileSync(DATA_PATH, result, "utf-8");

  console.log(`\n📝 更新完成：成功 ${successCount}/${phones.length} 款手机`);
  console.log(`📄 文件已保存：${DATA_PATH}`);
}

main().catch((err) => {
  console.error("❌ 脚本执行失败:", err);
  process.exit(1);
});