export const Initialcategories = [{
    id:crypto.randomUUID(),
    categoryName:"Солодощі"
},{
    id:crypto.randomUUID(),
    categoryName:"Напої"
},{
    id:crypto.randomUUID(),
    categoryName:"Риба"
},{
    id:crypto.randomUUID(),
    categoryName:"М'ясо"
},{
    id:crypto.randomUUID(),
    categoryName:"Овочі"
},{
    id:crypto.randomUUID(),
    categoryName:"Фрукти"
},{
    id:crypto.randomUUID(),
    categoryName:"Молочка"
}]
export const InitialUsers = [{
    id:crypto.randomUUID(),
    email:"customer@shop.com",
    password:"customer123",
    name:"Олег",
    lastName:"Возняк",
    patronymic:"Петрович",
    isAdmin:false
},{
    id:crypto.randomUUID(),
    email:"admin@shop.com",
    password:"admin123",
    name:"Святослав",
    lastName:"Паламар",
    patronymic:"Васильович",
    isAdmin:true
}]

export const InitialProducts = [
  // 🍫 Солодощі
  {
    id: crypto.randomUUID(),
    name: "Twix",
    price: 42,
    description: "Хрумке печиво з карамеллю та молочним шоколадом.",
    img: "https://www.twix.com/cdn-cgi/image/width=600,height=600,f=auto,quality=90/sites/g/files/fnmzdf236/files/migrate-product-files/pm57alsea7mspqhhgfuf.png",
    stock: 30,
    category: "Солодощі",
    
  },
  {
    id: crypto.randomUUID(),
    name: "Gangster",
    price: 40,
    description: "Шоколадний батончик з арахісом та карамеллю",
    img: "https://vale-ukraine.com/wp-content/uploads/2025/02/gang-baton-nuga-sajt.png",
    stock: 55,
    category: "Солодощі",
    
  },
  {
    id: crypto.randomUUID(),
    name: "Milka",
    price: 55,
    description: "Молочний шоколад з вершковим смаком.",
    img: "https://images.prom.ua/6380004050_w1280_h640_6380004050.jpg",
    stock: 40,
    category: "Солодощі",
    
  },

  // 🥛 Молочка
  {
    id: crypto.randomUUID(),
    name: "Молоко",
    price: 38,
    description: "Натуральне молоко для щоденного вживання.",
    img: "https://vitmark.com/wp-content/uploads/2025/09/500%D1%85500-NM.png",
    stock: 50,
    category: "Молочка",
    
  },
  {
    id: crypto.randomUUID(),
    name: "Сир",
    price: 120,
    description: "Твердий сир з насиченим смаком.",
    img: "https://nssz.com.ua/image/catalog/other_products/madjore.png",
    stock: 20,
    category: "Молочка",
    
  },
  {
    id: crypto.randomUUID(),
    name: "Йогурт",
    price: 26,
    description: "Ніжний йогурт для легкого перекусу.",
    img: "https://varus.ua/img/product/670/670/2656676",
    stock: 40,
    category: "Молочка",
    
  },

  // 🥩 М'ясо
  {
    id: crypto.randomUUID(),
    name: "Курка",
    price: 145,
    description: "Свіже куряче філе для різних страв.",
    img: "https://img.freepik.com/free-photo/raw-board-breast-cutting-fresh_1203-5517.jpg?semt=ais_hybrid&w=740&q=80",
    stock: 25,
    category: "М'ясо",
    
  },
  {
    id: crypto.randomUUID(),
    name: "Яловичина",
    price: 260,
    description: "Соковите м’ясо для стейків та супів.",
    img: "https://navolyni.com/image-cache/?w=300&h=280&a=3&f=static-files%2Fimg%2Fgoods%2F2e%2F57%2Fshinka-yalovicha-891750.png",
    stock: 15,
    category: "М'ясо",
    
  },

  // 🐟 Риба
  {
    id: crypto.randomUUID(),
    name: "Лосось",
    price: 320,
    description: "Ніжне філе лосося для грилю чи запікання.",
    img: "https://png.klev.club/uploads/posts/2024-04/png-klev-club-804q-p-semga-png-24.png",
    stock: 10,
    category: "Риба",
   
  },
  {
    id: crypto.randomUUID(),
    name: "Хек",
    price: 135,
    description: "Світла риба з ніжним м’ясом.",
    img: "https://w7.pngwing.com/pngs/905/916/png-transparent-fish-fillet-atlantic-cod-atlantic-salmon-fish-seafood-animals-fish-products.png",
    stock: 22,
    category: "Риба",
    
  },
  {
    id: crypto.randomUUID(),
    name: "Скумбрія",
    price: 160,
    description: "Ароматна скумбрія для запікання.",
    img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTcWR4hwW_fm0vHgDnjk45wJKgvqYEseZPcMg&s",
    stock: 17,
    category: "Риба",
    
  },

  // 🍏 Фрукти
  {
    id: crypto.randomUUID(),
    name: "Яблуко",
    price: 32,
    description: "Соковите яблуко для перекусу.",
    img: "https://photoshop-kopona.com/uploads/posts/2019-05/1558060785_apple_53.jpg",
    stock: 100,
    category: "Фрукти",
   
  },
  {
    id: crypto.randomUUID(),
    name: "Банан",
    price: 45,
    description: "Стиглий банан для енергії.",
    img: "https://similarpng.com/_next/image?url=https%3A%2F%2Fimage.similarpng.com%2Ffile%2Fsimilarpng%2Fvery-thumbnail%2F2021%2F12%2FFresh-fruit-banana-isolated-on-transparent-background-PNG.png&w=3840&q=75",
    stock: 80,
    category: "Фрукти",
   
  },
  {
    id: crypto.randomUUID(),
    name: "Апельсин",
    price: 50,
    description: "Соковитий апельсин для перекусу.",
    img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRdu3cGY_05fRnMXd-7i9ehcLKSkjZpyt7c3w&s",
    stock: 60,
    category: "Фрукти",
    
  },

  // 🥕 Овочі
  {
    id: crypto.randomUUID(),
    name: "Помідор",
    price: 60,
    description: "Свіжий помідор для салатів.",
    img: "https://png.klev.club/uploads/posts/2024-03/png-klev-club-p-pomidor-png-22.png",
    stock: 70,
    category: "Овочі",
   
  },
  {
    id: crypto.randomUUID(),
    name: "Огірок",
    price: 40,
    description: "Хрусткий огірок для салатів.",
    img: "https://w7.pngwing.com/pngs/597/855/png-transparent-cucumber-vegetables.png",
    stock: 80,
    category: "Овочі",
   
  },

  // 🥤 Напої
  {
    id: crypto.randomUUID(),
    name: "Кола",
    price: 34,
    description: "Газований напій з класичним смаком.",
    img: "https://foni.papik.pro/uploads/posts/2024-09/foni-papik-pro-f8m9-p-kartinki-kola-na-prozrachnom-fone-27.png",
    stock: 60,
    category: "Напої",
    
  },
  {
    id: crypto.randomUUID(),
    name: "Сік",
    price: 48,
    description: "Фруктовий сік для освіження.",
    img: "https://img2.zakaz.ua/1.1613032601.ad72436478c_2021-02-11_Tatyana_L/1.1613032601.SNCPSG10.obj.0.1.jpg.oe.jpg.pf.jpg.350nowm.jpg.350x.jpg",
    stock: 45,
    category: "Напої",
   
  },
  {
    id: crypto.randomUUID(),
    name: "Вода",
    price: 18,
    description: "Чиста вода для щоденного вживання.",
    img: "https://foodcity.ru/storage/products/June2019/eabvNQJtWvUXe9KpTfWi.jpg",
    stock: 100,
    category: "Напої",
    
  }
]
