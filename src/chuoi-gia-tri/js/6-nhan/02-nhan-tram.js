makeGroundLabel(0, null, [-465 + VAO, gz(-5) - 54], 'Mía nguyên liệu', 'Sugar cane · 36.000 ha', 'node', 68, 23);
makeGroundLabel(0, null, [-199 + VAO / 2, -26], 'Thu hoạch mía', 'Harvest · về lò trong 24 giờ', 'node', 74, 23);
makeGroundLabel(0, null, [gxVao(-12), 203], 'Thu hoạch mía bằng máy', 'Mechanical harvesting', 'node', 92, 23);

makeGroundLabel(1, null, [-14, -399], 'Nhà máy đường An Khê', 'Sugar mill · ép 25.000 tấn mía/ngày', 'node', 104, 25);

makeGroundLabel(2, null, [165, -399], 'Đường từ mía', 'RS, đường vàng · 224.500 tấn/vụ', 'node', 74, 23);
makeGroundLabel(2, null, [305, -399], 'Tinh luyện RE', 'Refinery · 1.000 tấn/ngày', 'node', 68, 23);
makeGroundLabel(2, null, [322, -283], 'Đường thô nhập khẩu', '', 'chip', 88, 15);
makeGroundLabel(2, null, [gxRa(22), -399], 'Đường thành phẩm', 'Refined sugar · gói 0,5–1 kg, bao 50 kg', 'node', 92, 23);

makeGroundLabel(3, null, [460, 59.5], 'Bã mía', 'Bagasse · thêm trấu, mùn cưa', 'node', 62, 21);
makeGroundLabel(3, null, [364, -118], 'Điện sinh khối An Khê', '95 MW · lên 135 MW cuối 2027', 'node', 84, 23);
makeGroundLabel(3, null, [830 + RA, -43], 'Hộ dân, doanh nghiệp', '212 triệu kWh năm 2025', 'node', 78, 23);
makeGroundLabel(3, null, [211, STEAM_Z], 'Hơi bão hoà, điện tự dùng', '', 'chip', 100, 16);
{ const m = gLabels[gLabels.length - 1]; m.position.y = 1.2; m.material.opacity = 1; }

makeGroundLabel(4, null, [305, 97], 'Mật rỉ (phụ phẩm)', 'Molasses (byproduct)', 'node', 72, 21);
makeGroundLabel(4, null, [585, 93], 'Nhà máy cồn (dự án)', 'Ethanol · chạy từ quý III/2028', 'node', 84, 23);
makeGroundLabel(4, null, [795 + RA, 93], 'Xuất xe bồn', 'Tanker out', 'node', 57, 23);
makeGroundLabel(4, null, [795 + RA, 202], 'Thức ăn chăn nuôi', 'Animal feed', 'node', 72, 22);

makeGroundLabel(1, null, [-27.5, 169], 'Bã bùn, tro lò thành phân hữu cơ', 'Filter cake & ash · back to the fields', 'node', 104, 23);
makeGroundLabel(1, null, [-180 + VAO / 2, 115], 'Bón ruộng', '', 'chip', 46, 15);
{ const m = gLabels[gLabels.length - 1]; m.position.y = 1.2; m.material.opacity = 1; }

makeGroundLabel(2, null, [gx(14), -381], 'Nhà máy nha', 'Malt syrup', 'node', 60, 21);
makeGroundLabel(5, null, [gx(14), gz(-8) - 18], 'Nhà máy sữa Vinasoy', 'Soy milk · ba nhà máy, 390 triệu lít/năm', 'node', 96, 23);
makeGroundLabel(6, null, [gx(14), gz(-5) - 17.5], 'Nước khoáng Thạch Bích, bia Dung Quất', 'Mineral water, brewery · bia 100 triệu lít/năm', 'node', 100, 23);
makeGroundLabel(6, null, [gx(14), gz(-2) - 17.5], 'Bánh kẹo Biscafun', 'Confectionery', 'node', 68, 23);

makeGroundLabel(5, null, [gxRa(22), -290], 'Sữa đậu nành', 'Soy milk', 'node', 66, 23);
makeGroundLabel(6, null, [gxRa(22), -153], 'Nước khoáng, bia, bánh kẹo', 'Beverages & snacks', 'node', 96, 23);
