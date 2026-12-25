const akBox = (x0, x1, z0, z1, h) => ({ x: 140 - (x0 + x1) / 2, z: -116 - (z0 + z1) / 2, w: x1 - x0, d: z1 - z0, h });
const AK = {

    baiXe: akBox(211.6, 255, -161, -56), canopy: akBox(211.6, 225.1, -120.4, -67.2, 14.6), epB: akBox(81, 170, -138, -111, 14), epA: akBox(78, 166, -106, -84, 13), dauB: akBox(170, 204, -137, -117, 9.6), dauA: akBox(166, 204, -102, -85, 8.6),
    cuoiEp: akBox(48, 80, -147, -124, 19), loCu: akBox(51, 77, -124, -97, 17), phuA: akBox(25, 41, -140, -121, 8), phuB: akBox(16, 40, -121, -87, 8.5), nhaXam: akBox(-46, -16, -123, -73, 13), hoaNghiem: akBox(83, 113, -82, -70, 7),

    nauTay: akBox(-31, 7, -10, 48, 21), nauDoi: akBox(7, 35, -8, 40, 16), nauGiua: akBox(35, 70, -19, 38, 11), nauBac: akBox(5, 77, -45, -20, 16), nauCao: akBox(55, 80, -25, -3, 22), nauXam: akBox(77, 125, -67, -44, 15), nauHoi: akBox(91, 124, -33, -10, 13), nauDong: akBox(72, 127, -9, 36, 15), nauPhu: akBox(35, 50, 44, 71, 7),

    cao: akBox(135, 175, -48, 35, 28), caoNam: akBox(131, 174, 36.5, 100, 13), phuTruoc: akBox(175, 186, -35, 24, 9), phuNgoai: akBox(186, 197, 5, 42, 11), thapThang: akBox(175, 184, 32, 47, 21),
    khoDai: akBox(68, 163, -181, -160, 5.6), kho1: akBox(46, 199, 106, 176, 6.5), kho2: akBox(52, 199, 184, 246, 6.5),
    vanPhong: akBox(212, 234, 14, 42, 7.8), nguyenLieu: akBox(167, 183, -179, -153, 7), nhaXe: akBox(217, 239, 80, 106, 5), nhaDoA: akBox(221, 239, 134, 168, 4.4), nhaDoB: akBox(224, 237, 112, 131, 4),

    lo1: akBox(-168, -145, -98, -73, 36), lo2: akBox(-128, -105, -98, -73, 36), bui1: akBox(-163, -145, -138, -112, 18), bui2: akBox(-125, -107, -138, -112, 18), tuabin: akBox(-166, -96, -69, -31, 17), tuabinPhu: akBox(-178, -166, -69, -31, 9), khoBa: akBox(-226, -192, -128, -66, 11),
    hanhLang: akBox(-101, -94, -150, -66, 12), khoiTrang: akBox(-73, -63, -87, -72, 12), nhaDieuHanh: akBox(-76, -54, -66, -41, 8), congVien: akBox(-145, -55, -15, 60), san220: akBox(-122, -32, 64, 142), dongBa: akBox(-265, -215, -185, -140), vuonCay: akBox(-30, 36, 74, 150)
};

const AK_TRANG = 1.55;
const ak = (x, z) => [140 - x, -116 - z];
const AK_TANKS = [[75, 52, 13, 12], [62, 79, 13, 12], [96, 79, 13, 12]], AK_STACKS = [[-154, -151, 1.75, 43], [-116, -151, 1.75, 43]], AK_OLDSTACK = [57, -154, 1.3, 30];

const ZONES = [
    [1, 'Bãi xe mía', [-100, 13, 7.5], '#7d8b57', ['baiXe']], [2, 'Nhà nhận mía', [-78, -22, 16.5], '#3c6933', ['canopy']], [3, 'Khu ép', [14, -7, 20.6], '#3c6933', ['epA', 'epB', 'dauA', 'dauB', 'cuoiEp', 'loCu', 'phuA', 'phuB']],
    [4, 'Khu nấu đường', [104, -124, 24], '#b0752a', ['nauTay', 'nauDoi', 'nauGiua', 'nauBac', 'nauCao', 'nauXam', 'nauHoi', 'nauDong', 'nauPhu', 'nhaXam']], [5, 'Khối nhà cao', [-15, -110, 34.6], '#9c6b24', ['cao', 'caoNam', 'phuTruoc', 'phuNgoai', 'thapThang']],
    [6, 'Kho đường', [17, -295, 14], '#cfa24a', ['kho1', 'kho2']], [7, 'Ba bồn trụ', [61, -181, 16], '#8a5238', []], [8, 'Phòng nguyên liệu, kho', [-4, 54, 9.5], '#7c8a94', ['nguyenLieu', 'khoDai']], [9, 'Văn phòng', [-80, -139, 12.5], '#97462f', ['vanPhong']],
    [10, 'Lò hơi, lọc bụi', [276, -10, 28], '#306186', ['lo1', 'lo2', 'bui1', 'bui2']], [11, 'Nhà tua-bin', [271, -66, 21], '#306186', ['tuabin', 'tuabinPhu']], [12, 'Kho bã, bãi bã', [349, -10, 16], '#a98f54', ['khoBa', 'dongBa']],
    [13, 'Sân 220 kV', [217, -222, 18], '#5a6b7a', ['san220']], [14, 'Công viên', [237, -146, 0.5], '#6f8f4a', ['congVien']], [15, 'Giải nhiệt, nước thải', [150, 152.5, 1.2], '#347f78', []]
];

const NOJOINT = [[197, 283, -173, -104], [-96, -70, -117, -97], [-69, -60, -372, -62], [-124, -69.2, -171, -163], [-59.8, 101.5, -221, -217.4], [97.5, 101.5, -268, -178], [104, 170, -266, -190], [-103.6, -84.4, -87.2, -74.8], [116, 308, 62, 81], [118, 308, 47.5, 56.5]];

const NHUA = 0xbab5ab, SAN = 0xd9d2c5, SAN_D = 0xc8c2b6; setKind('yard', NHUA, SAN, SAN_D);
setKind('plant', 0x7f9150, 0x7c8a4d, 0x6f7f45, 0x4f7a3f); setKind('plaster', 0x5d7f56, 0xa9583f, 0xe9e6da);
