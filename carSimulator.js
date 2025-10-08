function carSimulator(marka, model, kilometre, fiyat) {
    const araba = {
      marka: marka,
      model: model,
      kilometre: kilometre,
      fiyat: fiyat,
      depo: 50,
  
      /* kodlar buraya */
      getPrice: function () {
        return 'Arabanın güncel piyasa değeri ' + this.fiyat + " TL'dir.";
      },
  
      refuel: function (eklenecekYakit) {
        this.depo += eklenecekYakit;
        if (this.depo >= 100) {
          this.depo = 100;
          return 'Depo %100 doludur.';
        } else {
          return 'Depo ' + '%' + this.depo + ' doludur.';
        }
      },
      drive: function (km) {
        const yuzKatiSayisi = Math.floor(km / 100);
        const harcananYakit = yuzKatiSayisi * 5;
        const degerKaybi = yuzKatiSayisi * 50;
  
        this.kilometre += km;
        this.depo -= harcananYakit;
        this.fiyat -= degerKaybi;
  
        return (
          "Araba'nın güncel kilometresi: " +
          this.kilometre +
          +' km' +
          "Araba'nın güncel fiyati: " +
          ' this.fiyat ' +
          'TL.'
        );
      },
    };
    return araba;
  }
  const araba1 = carSimulator('Toyota', 'Corolla', 40000, 1200000);
  
  console.log(araba1.getPrice()); // Arabanın güncel piyasa değeri
  console.log(araba1.refuel(20)); // Yakıt ekle
  console.log(araba1.refuel(120)); // Yakıt ekle, depo dolacak
  console.log(araba1.drive(100)); // Araba sür
  

  