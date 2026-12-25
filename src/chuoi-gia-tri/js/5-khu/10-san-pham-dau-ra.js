{
    const K = new Kit(), Z = gz(-10); padGrid(K, 12, 16, -10, -9, SAN); syrupPlant(K, gx(14), gz(-9.5));
    K.flush(gStage[2]);
}

{
    const K = new Kit(), Z = gz(-7); padGrid(K, 12, 16, -8, -6, SAN); soyPlant(K, gx(14), Z);
    K.flush(gStage[5]);
}

{
    const K = new Kit(), Z = gz(-3);
    padGrid(K, 12, 16, -5, -3, SAN); drinkPlants(K, gx(14), gz(-4)); padGrid(K, 12, 16, -2, 0, SAN); candyPlant(K, gx(14), gz(-1));
    K.flush(gStage[6]);
}
