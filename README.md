# Weather Tracking

Repo của app thời tiết Weather Tracking (iOS, khung 375 pt). Hiện có design token: các biến thiết kế của app, lấy từ [tệp Figma Weather Tracking](https://www.figma.com/design/kdq3VEkAhdDnnDMLotx9iO/Weather-Tracking?node-id=7008-27) (trang Foundation). Lấy ngày 20/12/2026.

| Tệp | Dùng để |
|---|---|
| `design-tokens/tokens.json` | Nguồn gốc, giữ nguyên tên biến trong Figma. Sửa ở đây. |
| `design-tokens/tokens.css` | Biến CSS, tự sinh từ `tokens.json`. Không sửa tay. |
| `design-tokens/build.mjs` | Sinh lại `tokens.css` và báo lỗi nếu token trỏ sai. |

## Chọn token nào

Màu chia 2 cấp, cấp sau trỏ về cấp trước:

```
palette            semantic
orange/400     →   bg/brand/primary          nền nút, chip đang chọn
black/600      →   text-icon/surface/primary chữ chính
alpha/orange/10% → bg/surface/accent         nền nhạt màu thương hiệu
```

1. Trên màn hình dùng token **semantic** theo vai trò: `bg` là nền, `text-icon` là chữ và icon, `border` là viền, `content` là màu nhấn theo loại thông tin (bão, mưa, gió...).
2. Không dùng thẳng **palette**. Palette chỉ để semantic trỏ vào.
3. Khoảng cách dùng `gap & margin`, bo góc dùng `corner radius`, viền dùng `border`, không dùng `root`. Chữ dùng cả kiểu chữ (ví dụ `.wt-body-14px-regular-ag`).
4. Thẻ và nút nền kính dùng `.wt-effect-glass` cộng nền `bg/surface/primary` (5%), như trong Figma.

```css
@import './design-tokens/tokens.css';

.chip--active {
  background: var(--wt-bg-brand-primary);
  color: var(--wt-text-icon-surface-inverse);
  padding: var(--wt-gap-margin-8) var(--wt-gap-margin-12);
  border-radius: var(--wt-corner-radius-24);
}
```

Bộ Semantic Tokens có 2 mode là **dark** (mặc định, dùng cho nền sáng) và **night** (nền tối, màn ban đêm). Thêm `data-theme="night"` vào thẻ `<html>` để đổi. `tokens.css` không kèm font, dự án cần tự nạp Inter.

Chạy lại sau khi sửa `tokens.json`:

```bash
node design-tokens/build.mjs
```

Cột **Có trên màn** cho biết token có được gắn vào màn hình hoặc component nào ngoài trang Foundation không. Với palette, nấc được tính là có khi màn dùng nó trực tiếp hoặc qua một token semantic.

## Palette

| Dải | Các nấc (giá trị) | Có trên màn |
|---|---|---|
| `white` | 900 `#c9cee1`, 800 `#d3d6e7`, 700 `#dde0ed`, 600 `#e8eaf2`, 500 `#ebedf4`, 400 `#eeeff5`, 100 `#ffffff`, 300 `#f1f2f7`, 200 `#f4f5f9` | 3/9 |
| `orange` | 100 `#ffece6`, 200 `#ffc0ac`, 300 `#ff9473`, 400 `#ff6839`, 500 `#ff3c00`, 600 `#c62f00`, 700 `#a02c02`, 800 `#531300`, 900 `#190600` | 1/9 |
| `green` | 100 `#e5f9f1`, 200 `#c2f1df`, 300 `#91e6c8`, 400 `#50d5a8`, 500 `#00d492`, 600 `#05df72`, 700 `#14ae66`, 800 `#095c35`, 900 `#053f24` | 3/9 |
| `black` | 100 `#c9cee1`, 200 `#878c9c`, 300 `#676c7d`, 400 `#48494e`, 500 `#292d3e`, 600 `#1b1e29`, 700 `#171922`, 800 `#13151d`, 900 `#0c0d12` | 6/9 |
| `light orange` | 100 `#fffaf5`, 200 `#ffe7d2`, 300 `#ffc28c`, 400 `#ff9c46`, 500 `#ff7700`, 600 `#b95600`, 700 `#733600`, 800 `#2d1500`, 900 `#0a0500` | 2/9 |
| `blue` | 100 `#ebf8ff`, 200 `#b7dbff`, 300 `#84beff`, 400 `#51a2ff`, 500 `#00bcff`, 600 `#009ae5`, 700 `#006ea9`, 800 `#01436e`, 900 `#021833` | 4/9 |
| `violet` | 100 `#f7ebff`, 200 `#eacdff`, 300 `#c27aff`, 400 `#bd5eff`, 500 `#ad46ff`, 600 `#8c22e0`, 700 `#6b0cb8`, 800 `#4c008a`, 900 `#2c0054` | 0/9 |
| `red` | 100 `#fff0f0`, 200 `#ffc2c3`, 300 `#ff9698`, 400 `#ff6467`, 500 `#fb2c36`, 600 `#e01b25`, 700 `#bd484d`, 800 `#822b30`, 900 `#451417` | 4/9 |
| `yellow` | 100 `#fff9e9`, 200 `#feeab8`, 300 `#fddc87`, 400 `#fccd55`, 500 `#fbbf24`, 600 `#c3941c`, 700 `#8a6914`, 800 `#523e0c`, 900 `#191304` | 0/9 |
| `alpha/black` | 5% `#1719220d`, 10% `#1719221a`, 15% `#17192226`, 20% `#17192233`, 30% `#1719224d`, 35% `#17192259`, 40% `#17192266`, 45% `#17192273`, 50% `#17192280`, 25% `#17192240` | 5/10 |
| `alpha/orange` | 5% `#ff3c000d`, 10% `#ff3c001a`, 15% `#ff3c0026`, 20% `#ff3c0033`, 25% `#ff3c0040`, 30% `#ff3c004d`, 35% `#ff3c0059`, 40% `#ff3c0066`, 45% `#ff3c0073`, 50% `#ff3c0080` | 2/10 |
| `alpha/blue` | 5% `#00bcff0d`, 10% `#00bcff1a`, 15% `#00bcff26`, 20% `#00bcff33`, 25% `#00bcff40`, 30% `#00bcff4d`, 35% `#00bcff59`, 40% `#00bcff66`, 45% `#00bcff73`, 50% `#00bcff80` | 1/10 |
| `alpha/violet` | 5% `#ad46ff0d`, 10% `#ad46ff1a`, 15% `#ad46ff26`, 20% `#ad46ff33`, 25% `#ad46ff40`, 30% `#ad46ff4d`, 35% `#ad46ff59`, 40% `#ad46ff66`, 45% `#ad46ff73`, 50% `#ad46ff80` | 0/10 |
| `alpha/red` | 5% `#fb2c360d`, 10% `#fb2c361a`, 15% `#fb2c3626`, 20% `#fb2c3633`, 25% `#fb2c3640`, 30% `#fb2c364d`, 35% `#fb2c3659`, 40% `#fb2c3666`, 45% `#fb2c3673`, 50% `#fb2c3680`, 60% `#fb2c3699` | 4/11 |
| `alpha/yellow` | 5% `#fbbf240d`, 10% `#fbbf241a`, 15% `#fbbf2426`, 20% `#fbbf2433`, 25% `#fbbf2440`, 30% `#fbbf244d`, 35% `#fbbf2459`, 40% `#fbbf2466`, 45% `#fbbf2473`, 50% `#fbbf2480` | 1/10 |
| `alpha/green` | 5% `#50d5a80d`, 10% `#50d5a81a`, 15% `#50d5a826`, 20% `#50d5a833`, 25% `#50d5a840`, 30% `#50d5a84d`, 35% `#50d5a859`, 40% `#50d5a866`, 45% `#50d5a873`, 50% `#50d5a880` | 1/10 |
| `alpha/white` | 65% `#ffffffa6`, 80% `#ffffffcc`, 40% `#ffffff66`, 45% `#ffffff73`, 20% `#ffffff33`, 15% `#ffffff26`, 85% `#ffffffd9`, 70% `#ffffffb2` | 6/8 |
| `alpha/undefined` | 50% `#ffffff` | 0/1 |

## Semantic

| Token | Trỏ tới | Giá trị | Night | Có trên màn |
|---|---|---|---|---|
| `bg/surface/primary` | `alpha/black/5%` | `#1719220d` | `#ffffff0d` | Có |
| `bg/surface/accent` | `alpha/orange/10%` | `#ff3c001a` | `#ff3c001a` | Có |
| `text-icon/surface/primary` | `black/600` | `#1b1e29` | `#ffffff` | Có |
| `text-icon/surface/second` | `black/300` | `#676c7d` | `#c9cee1` | Có |
| `text-icon/surface/muse` | `alpha/black/50%` | `#17192280` | `#ffffff` | Có |
| `text-icon/state/danger` | `red/400` | `#ff6467` | `#ff6467` | Có |
| `text-icon/state/warning` | `light orange/500` | `#ff7700` | `#ff7700` | Có |
| `text-icon/state/success` | `green/500` | `#00d492` | `#00d492` | Có |
| `text-icon/state/infor` | `blue/600` | `#009ae5` | `#009ae5` | Có |
| `text-icon/state/disabled` | `black/400` | `#48494e` | `#48494e` | Chưa |
| `border/primary` | `black/500` | `#292d3e` | `#878c9c` | Có |
| `border/second` | `black/600` | `#1b1e29` | `#1b1e29` | Có |
| `border/tertiary` | `black/300` | `#676c7d` | `#676c7d` | Có |
| `border/brand` | `orange/500` | `#ff3c00` | `#ff3c00` | Chưa |
| `border/brand-focus` | `orange/400` | `#ff6839` | `#ff6839` | Có |
| `border/danger` | `red/400` | `#ff6467` | `#e01b25` | Có |
| `border/success` | `light orange/500` | `#ff7700` | `#ff7700` | Chưa |
| `border/info` | `blue/600` | `#009ae5` | `#009ae5` | Có |
| `content/surface-brand` | `alpha/orange/10%` | `#ff3c001a` | `#ff3c001a` | Có |
| `bg/surface/inverse` | `white/100` | `#ffffff` | `#1b1e29` | Có |
| `content/surface-violet` | `alpha/violet/10%` | `#ad46ff1a` | `#ad46ff1a` | Chưa |
| `content/surface-blue` | `alpha/blue/10%` | `#00bcff1a` | `#00bcff1a` | Có |
| `content/overlay-new` | `alpha/green/10%` | `#50d5a81a` | `#50d5a81a` | Có |
| `content/violet` | `violet/400` | `#bd5eff` | `#bd5eff` | Chưa |
| `content/yellow` | `yellow/500` | `#fbbf24` | `#fbbf24` | Chưa |
| `content/surface-yellow` | `alpha/yellow/10%` | `#fbbf241a` | `#fbbf241a` | Có |
| `content/surface-red` | `alpha/red/10%` | `#fb2c361a` | `#fb2c361a` | Có |
| `bg/brand/primary` | `orange/400` | `#ff6839` | `#ffffff0d` | Có |
| `bg/brand/second` | `orange/400 × 50%` | `#ff683980` | `#ffffff0d` | Có |
| `text-icon/surface/inverse` | `white/100` | `#ffffff` | `#ffffff` | Có |
| `border/inverse` | `white/100` | `#ffffff` | `#009ae5` | Có |
| `bg/surface/second` | `white/100 × 60%` | `#ffffff99` | `#ffffff0d` | Có |

## Kích thước

| Token | Trỏ tới | Giá trị | Có trên màn |
|---|---|---|---|
| `corner radius/4` | `root/4` | `4px` | Chưa |
| `corner radius/8` | `root/8` | `8px` | Có |
| `corner radius/12` | `root/12` | `12px` | Có |
| `gap & margin/4` | `root/4` | `4px` | Có |
| `gap & margin/8` | `root/8` | `8px` | Có |
| `gap & margin/12` | `root/12` | `12px` | Có |
| `gap & margin/16` | `root/16` | `16px` | Có |
| `gap & margin/24` | `root/24` | `24px` | Có |
| `opacity/8%` |  | `0.08` | Có |
| `opacity/16%` |  | `0.16` | Chưa |
| `opacity/24%` |  | `0.24` | Có |
| `opacity/32%` |  | `0.32` | Có |
| `opacity/40%` |  | `0.2` | Chưa |
| `opacity/48%` |  | `0.48` | Chưa |
| `opacity/56%` |  | `0.56` | Có |
| `opacity/64%` |  | `0.64` | Chưa |
| `border/1` | `root/1` | `1px` | Có |
| `border/2` | `root/2` | `2px` | Chưa |
| `gap & margin/32` | `root/32` | `32px` | Chưa |
| `gap & margin/48` | `root/48` | `48px` | Chưa |
| `gap & margin/64` | `root/64` | `64px` | Chưa |
| `corner radius/6` | `root/6` | `6px` | Chưa |
| `corner radius/16` | `root/16` | `16px` | Chưa |
| `corner radius/24` | `root/24` | `24px` | Chưa |
| `gap & margin/6` | `root/6` | `6px` | Có |

`root/*` là thang số gốc (0 đến 96 px) để các token trên trỏ vào.

## Chữ

| Token | Trỏ tới | Giá trị | Có trên màn |
|---|---|---|---|
| `font Red Hat Display/Font family` |  | `"inter"` | Có |
| `font Red Hat Display/Fw-regular` |  | `"regular"` | Có |
| `font Red Hat Display/Fw-bold` |  | `"bold"` | Chưa |
| `font Red Hat Display/Fw-ExB` |  | `"Extra bold"` | Chưa |
| `font Red Hat Display/Fw-medium` |  | `"Medium"` | Có |
| `font Red Hat Display/Fw-black italic` |  | `"Black italic"` | Chưa |

Kiểu chữ (text style) nằm trong `textStyle` của `tokens.json` và thành class `.wt-*` trong `tokens.css`. Tất cả dùng Inter. Các kiểu `headline/*` tự viết hoa (`TITLE` hoặc `UPPER`), nên tiêu đề trên màn dùng `body/24px/bold.ag`.

## Điểm cần lưu ý trong tệp Figma

- **Tên giữ đúng như Figma, kể cả chỗ sai chính tả**, để tra hai bên khớp nhau: `line-heigt/*` (line-height), `text-icon/surface/muse` (muted), `text-icon/state/infor` (info), `boder/input` (style màu viền).
- **Tên mode ngược nghĩa:** mode mặc định của Semantic Tokens tên là `dark` nhưng là bộ màu cho nền sáng (chữ `black/600`). Mode tối tên là `night`. Nên đổi thành `light` và `dark`.
- **`border/success` trỏ về `light orange/500`** (màu cam cảnh báo), trùng với `text-icon/state/warning`. Có lẽ phải là `green/500`.
- **Tên token không khớp giá trị:** `opacity/40%` có giá trị 20. `alpha/undefined/50%` là trắng đặc 100%, không phải 50%.
- **`black/100` và `white/900` cùng là `#c9cee1`.** Dải `alpha/orange/*` dựa trên `orange/500` (`#ff3c00`) chứ không phải màu thương hiệu `orange/400` (`#ff6839`).
- **Nhóm chữ tên `font Red Hat Display/*` nhưng giá trị là Inter.** Các độ đậm trong nhóm này (`Fw-ExB`, `Fw-black italic`) repo đổi sang số 800 và 900.
- **Kiểu chữ tên một đằng, đậm một nẻo:** `body/20px/medium.ag` và `body/24px/medium.ag` thật ra là Inter Bold, `body/12px/semi.ag` và `body/10px/semi.ag` là Inter Medium.
- **Còn biến đã xoá vẫn nằm trong tệp:** `green/300` cũ (`#00ffa6`), `text/brand/primary`, `bg/surface/base`, `bg/surface/hover`, `bg/brand/hover`, `text-icon/surface/tertiary`, `text-icon/surface/on-brand`, nhóm `font Roboto/*` (Open Sans Hebrew Condensed) và 2 màu `Purple/*` trong bộ Typography. Repo không đưa vào.
- **Có 9 bộ biến rỗng** (`1. Color collection`, `2. Color Semantic`, `1. color palette`, `2. color semantic`, `4. global dimension`...). Nên xoá để bảng Variables gọn.
- **Hai kiểu chữ `Card Sport/*` dùng Open Sans Hebrew Condensed**, không thuộc hệ chữ Inter của app. Repo không đưa vào.
- Effect `glass` là hiệu ứng Glass riêng của Figma (khúc xạ và làm mờ nền). `.wt-effect-glass` chỉ làm gần đúng bằng `backdrop-filter`.
