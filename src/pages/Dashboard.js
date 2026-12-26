// Dashboard.js
import React, { useState } from "react";
import "./Dashboard.css";

const products = [
  { name: "Classic casual look", price: "₹1,000", image: "https://images.unsplash.com/photo-1598554747436-c9293d6a588f?q=80" },
  { name: "Feminine and versatile", price: "₹1,080", image: "https://images.unsplash.com/photo-1714205901220-7ab7085b94c4?w=600" },
  { name: "Timeless casual combo", price: "₹1,400", image: "https://plus.unsplash.com/premium_photo-1687989651379-4769101a588f?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OXx8VGltZWxlc3MlMjBjYXN1YWwlMjBjb21ib3xlbnwwfHwwfHx8MA%3D%3D" },
  { name: "Cool summer combo", price: "₹2,250", image: "https://images.unsplash.com/photo-1599346821185-6860259a6db7?w=600" },
  { name: "Preppy winter style", price: "₹2,200", image: "https://plus.unsplash.com/premium_photo-1708274138198-b6c96bc5cd5e?w=600" },
  { name: "Edgy Indo-western style", price: "₹1,200", image: "https://images.unsplash.com/photo-1718837437808-f44095bff3f0?w=600" },
  { name: "Athleisure outfit", price: "₹1,850", image: "https://images.unsplash.com/photo-1591678495920-daa30e3d2c38?w=600" },
  { name: "Comfortable traditional look", price: "₹1,800", image: "https://i.pinimg.com/originals/0f/3e/3c/0f3e3c5bbd6b83b0ad39273e3c336175.jpg" },
  { name: "Chic and semi-formal", price: "₹1,400", image: "https://i.pinimg.com/564x/f4/5b/36/f45b363915524a2f829896e9c3b7d06b.jpg" },
  { name: "Ethnic fusion look", price: "₹1,200", image: "https://absolutelydesi.com/wp-content/uploads/2023/08/SHVAAS-By-VASTRAMAY-Men-s-Blue-Dot-Printed-Denim-Kurta-1.jpg" },
  { name: "Casual everyday outfit", price: "₹1,670", image: "https://images.unsplash.com/photo-1614744919156-71105bdbdca4?w=600" },
  { name: "Stylish and laid-back", price: "₹1,500", image: "https://images.unsplash.com/photo-1615387363438-60d31c6c8d3e?w=600" },
];

const catalogData = [
  {
    name: "For Wedding",
    images: [
      "https://kalistastudio.in/cdn/shop/files/LH-111_1.jpg?format=pjpg&v=1683284814&width=1100",
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQvSIGpn4MinDaiSIFCtL5rb8z7h18UpOqVpOvZ7KigkjAbqW-kxVWcVLBIHpO7iPoZ4qo&usqp=CAU",
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQvxmR0Qa0JzJfLkNVY-87DwuoH2-glBflGRLfxFV-NELW6H2YQ_7zg2Eqd3KTL_v-rzIA&usqp=CAU",
      "https://cdn.shopify.com/s/files/1/0682/3755/8034/files/5_97b09d0b-8c2d-4ad2-9651-6c6747ecfc23_480x480.webp?v=1732455001",
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSf7ANjurbmKXUfp1D-NIxLXfdsTbRnQ8gWoQ&s",
      "https://i.etsystatic.com/28610267/r/il/f311d9/5883861949/il_fullxfull.5883861949_709m.jpg",
      "https://static3.azafashions.com/uploads/landing_page_section_content_image/1740488461896roka-app.jpg",
      "https://i.pinimg.com/736x/f5/50/12/f5501262990c0f1e8bca998966ac5327.jpg",
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT_nNndPVuHb4x-ExZKxaB7dfe8tRy42hItjPrHpLN19jAX5K02TkQuUR_n4kVAbbAAFUw&usqp=CAU",
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTnhJV3S_vP_LAM5chYdGpFsFapkGAK-lbYXzFIiqAPGgR_BpDGm81ORB-_EmJBpGl4kto&usqp=CAU",
      "https://www.brides.com/thmb/phFLfofOAS5QwbvIjmNwd1hhfLY=/1500x0/filters:no_upscale():max_bytes(150000):strip_icc()/justina-jordan-wedding-sq-b9f66d2a153349e186d1048ddb44f93a.jpg",
    ],
  },
  {
    name: "For Party",
    images: [
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTKBkSaIOGgxaXVqBvtqp88I_FjgSwBNzImsQ&s",
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQxBiPGYZYlNc6MHHmUFUgHF5uNaMNG6cSHla2IC9yxu-C_WzTnv80KT0wdpm_898jWE9c&usqp=CAU",
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS30z-GbfX3zSQi3VygwBDo7kbrtOQjuVBUp20uuYSvzBQxE714I4zkYbvpy_pERfQyIuk&usqp=CAU",
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTo-2M-UqwzTHzfdIJ0rC_TneaW8Jy0Pd1rsNk5UuQL-15xkZfE9ALDsd1w5zALqUZJNoI&usqp=CAU",
      "https://www.instyle.com/thmb/G5VPl8io7C9263Z4qiA5XbEj2tI=/1500x0/filters:no_upscale():max_bytes(150000):strip_icc()/GettyImages-1469683852-148ee62bfc7a4a11ac19d295ca297673.jpg",
      "https://images.bewakoof.com/uploads/grid/app/Ruffled-Dress-new-year-party-dress-bewakoof-blog-7-1609131749.jpg",
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQfHcwhDOqFEUBjvT1a9W6ObEeQTJkIFCql8_o46lhISVjAxuI98a5Ql5srCtl7Ky7Bi2E&usqp=CAU",
      "https://cdn.shopify.com/s/files/1/0606/0752/9172/files/Blog_Post_Images_5_480x480.jpg?v=1709551380",
      "https://cdn.shopify.com/s/files/1/0606/0752/9172/files/Blog_Post_Images_6_480x480.jpg?v=1709551422",
      "https://media-api.xogrp.com/images/0513b6a5-1b41-415d-a6a3-0ae1120c3fe0~rs_768.h-cr_0.31.720.991",

    ],
  },
  {
    name: "For Interview",
    images: [
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQU1krIV6FDI3aVc8tX-DTR2C-11cYTFSprKGc79xeSpmXfh_S_pzaHofHBj0Lb7y37vJE&usqp=CAU",
      "https://i.pinimg.com/474x/ee/a0/9c/eea09c966219f78af29873c0367c5243.jpg",
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRmAwEWFCo21gcCaGhqjgnwcHEld5KOavWdw1qKaAO24574MzQJh4xTJloIHu_oCKyCpdk&usqp=CAU",
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRBsHDVXMGXEss-MwLvFIzVQnLhEDz67lO49QdkkyP-mLksHMPH9Ue1OvA_AMn7knVFivc&usqp=CAU",
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSkYHuPrFetPTIyndW_0z6x3LHLiyauSUc4shKdI1UgIKboMNEK95t5QSHAkacwnAIC7h0&usqp=CAU",
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTBY59wB6IxdDI4VUhHsl4kd95caBLI5_as6wOMZ-6LareKWnGgaflkwTS-a8A1vreTDhc&usqp=CAU",
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRod2NJB6J6eFlTeKqpMRw0tsVpkGmUrMF4WdmdVW9i4s_Wi7DKvNaC87dNm70P2kNbdFA&usqp=CAU",
      "https://images.opumo.com/wordpress/wp-content/uploads/2023/09/opumo-10-870x1200.jpg",
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSdH9l-ZbXX77BsXkoz9W1hpSgW_kwxQjn83YBjcaaoZDQe7DYJlCfpimVJWAuN4rOfpd4&usqp=CAU",
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQzceoBlJl7M1FFqEJ9ab-fbPPjRdZvudbldnTltZyQvM_6rAoYpsO6wYkp49MTfTfVuok&usqp=CAU",
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS-I1MZXxvyYzu7veo-mCPF70ALE00YNBvafn0BVRRUOh7_guoAW-KiywPHpdjF_RsDneY&usqp=CAU",
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRf74siEVX6zQM1XYGE1uOJWgGOB3xyaTGj6_uHqMuFiuHhArsU3807SvRCIrRPuONSFt0&usqp=CAU",
    ],
  },
  {
    name: "For Family Function",
    images: [
      "https://theloom.in/blog/wp-content/uploads/2023/09/iw902-_1_-e1694429786413.png",
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRSPC-3TFm0u10n4p-aLnoQuGS6zQG30mB7ULzmAAjqS6y158fmB84CzKK27BX_vnFYUuQ&usqp=CAU",
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQwBhIWlDQQjr16spn4lI_JHaRhMwPHnlxEfE6rKJS3c7nSc7w5O43kSeIg8hsDN_vYGWc&usqp=CAU",
      "https://i.pinimg.com/474x/2b/23/c2/2b23c29bbc3a2dac3de8290fe2667297.jpg",
      "https://theloom.in/blog/wp-content/uploads/sb-instagram-feed-images/260351634_323430479249876_6778694142717042872_nfull.jpg",
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTIEvx7nmwxecydBRxEHLYSsboGeBkjX4LgnSJ8xWxkwah4EJ810JziSUCDcRGkCusxGVY&usqp=CAU",
      "https://images.bewakoof.com/utter/content/4618/content_A_Lacey_Dreamland_-_Dress_for_Haldi_Function_-_Bewakoof_Blog.jpg",
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcShfPtqZXrjml0pAnjKPI8-MWYWu-Lt650_wFx2bMLpPJy5-r7QPFkyuo_ru4ZGMqreri4&usqp=CAU",
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT_4Jxset-7Y46E2uPQmXs32SSXTQhncujrr55y8QHBshdhrCjzKujfdc3v_1eku11TPWo&usqp=CAU",
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ_gpO9Haogol9FK77NIbgBh9FDEZY26FpokFdx_sHJpPATBV183kSnrg4KRmvYWsIp41c&usqp=CAU",
      "https://medias.utsavfashion.com/media/catalog/product/cache/1/small_image/295x/040ec09b1e35df139433887a97daa66f/e/m/embroidered-cotton-silk-sherwani-in-fawn-v3-mte2616.jpg",
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS87tiYRk_Lsj9hjgQbkVRJH-1IChckyafdN5UHeZ5FrUpn5mjG2dKqaU7m6ZdIA5bMYV4&usqp=CAU",
    ],
  },
  {
    name: "For Travel",
    images: [
      "https://i.pinimg.com/736x/c7/79/54/c7795402e81e68ca17971f25b9869b7b.jpg",
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQNvLx_5eZ-AfORWqtmCdS__7z5X0cQo1i-FcAFCNvgdung2c3ZmdWwZSly7qCKs11h4XY&usqp=CAU",
      "https://specials-images.forbesimg.com/imageserve/66f3fb8acd0b6df219cf9bf3/Woman-wearing-Tanming-Women-s-2-Piece-Lounge-Set-in-Apricot/0x800.jpg?cropX1=0&cropX2=672&cropY1=0&cropY2=878",
      "https://www.stylebysavina.com/wp-content/uploads/2021/05/travel-outfits-for-ladies.jpg",
      "https://www.thebellevoyage.com/wp-content/uploads/2023/07/28-LABSET01-BLK-Model-Kristine-Szabo-23SP_1958_v1_sRGB.jpg.webp",
      "https://m.media-amazon.com/images/S/al-na-9d5791cf-3faf/2d384f38-58d4-4cc9-ad59-34a71e902266._SL480_.jpg",
      "https://www.instyle.com/thmb/4gvyJm4k1xGC0QSKxym25b_6QiM=/1500x0/filters:no_upscale():max_bytes(150000):strip_icc()/GettyImages-1412734856-b99340ee3e58449187c172955a9b285e.jpg",
      "https://www.lifewithmar.com/wp-content/uploads/2024/05/summer-airport-outfits-10.jpeg",
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSGpDBzKpCTwFcDOYgRttPcezo8VdZRvsQRfmaNoSvb3agUwHijIyvHj0-vGVDfPYqH77w&usqp=CAU",
    ],
  },
  {
    name: "For Cafe/Restaurant",
    images: [
      "https://thumbs.dreamstime.com/b/beautiful-woman-dark-hair-elegant-outfit-sitting-cafe-fashion-outdoor-photo-drinking-tea-croissant-129806525.jpg",
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRPON8RPjuZpbHZoxZPOv3ZnLFbNMLIh6-BuqAspmACi578zkmmXPmiD9KcLZ7BL2ZC250&usqp=CAU",
      "https://plus.unsplash.com/premium_photo-1671581560049-4f68d07a08e8?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OXx8Y2FmZSUyRnJlc3R1cmFudCUyMG91dGZpdHxlbnwwfHwwfHx8MA%3D%3D",
      "https://plus.unsplash.com/premium_photo-1726750858976-05e1fbf988fa?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8Y2FmZSUyRnJlc3R1cmFudCUyMG91dGZpdHxlbnwwfHwwfHx8MA%3D%3D",
      "https://plus.unsplash.com/premium_photo-1681681061541-7c072d512df9?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1yZWxhdGVkfDd8fHxlbnwwfHx8fHw%3D",
      "https://plus.unsplash.com/premium_photo-1663013418849-f0ede8dfdeef?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1yZWxhdGVkfDE0fHx8ZW58MHx8fHx8",
      "https://i.pinimg.com/736x/87/ba/3e/87ba3e0d2d6d308b1b33fab0a266c70f.jpg",
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT0gT5JhG0Dr0RjkTIJUzDQmb2VdGszuBXDhJd5xQWPBlaFThoDfrgb5jqxcu3VnkO8H84&usqp=CAU",
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRDjZSjaGTRnP7Tx8xUGR5ioTtlRD5Fwlx6x8AiDd0KmBOqlUpQW5BBFtuk7TCq4RZZMP0&usqp=CAU",
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRLsyK7Imwpw1Mi1uYJfLg9f_Wkrg52W1eet3gQjmjhUDWGIV4E_QYKV0y0c8gIgZ4b97Q&usqp=CAU",
      "https://lh3.googleusercontent.com/qQbbPipFiE7vO2RJbWLxVsFElolHB9JHnCFZvzYsGpMJCOFGm-crHrJotivj08E7NMKJbHo5h0W0F6BIXxfXpNqHnIhy5kxJP1tHyvCCuA=w360-rw",
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTYV3A5uo_e0NIiLamAkDQVjrhhmcM_tiCp2Ds2g_qXLejXpSnNyeaxZnWaVH9lNJk0yTM&usqp=CAU",
    ],
  },
  {
    name: "For Gym",
    images: [
      "https://images.unsplash.com/photo-1706550632537-075814d09db1?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8ZmVtYWxlJTIwZm9yJTIwZ3ltJTIwb3V0Zml0fGVufDB8fDB8fHww",
      "https://images.unsplash.com/photo-1598890208253-b94e37923365?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTF8fGZlbWFsZSUyMGZvciUyMGd5bSUyMG91dGZpdHxlbnwwfHwwfHx8MA%3D%3D",
      "https://images.unsplash.com/photo-1571385778997-1ae4643264e6?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTR8fGZlbWFsZSUyMGZvciUyMGd5bSUyMG91dGZpdHxlbnwwfHwwfHx8MA%3D%3D",
      "https://images.unsplash.com/photo-1712148047382-249e0a08cdfb?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTJ8fGZlbWFsZSUyMGZvciUyMGd5bSUyMG91dGZpdHxlbnwwfHwwfHx8MA%3D%3D",
      "https://images.unsplash.com/photo-1711979462800-bf42313fcfec?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTl8fGZlbWFsZSUyMGZvciUyMGd5bSUyMG91dGZpdHxlbnwwfHwwfHx8MA%3D%3D",
      "https://plus.unsplash.com/premium_photo-1664298341091-9281d574b0f5?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NXx8bWFsZSUyMGZvciUyMGd5bSUyMG91dGZpdHxlbnwwfHwwfHx8MA%3D%3D",
      "https://images.unsplash.com/photo-1747213848474-b89023221e20?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTJ8fG1hbGUlMjBmb3IlMjBneW0lMjBvdXRmaXR8ZW58MHx8MHx8fDA%3D",
      "https://images.unsplash.com/photo-1640943136566-3edeb13e3d3b?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTR8fG1hbGUlMjBmb3IlMjBneW0lMjBvdXRmaXR8ZW58MHx8MHx8fDA%3D",
      "https://plus.unsplash.com/premium_photo-1664298336349-5f509828df83?q=80&w=1976&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    ],
  },
];

function Dashboard() {
  const [selectedCategory, setSelectedCategory] = useState(null);

  return (
    <div className="dashboard">
      <header className="header">
        <h1>Feel yourself</h1>
        <img
          src="https://i.etsystatic.com/19939382/c/1980/1572/0/938/il/168cbd/5948357868/il_680x540.5948357868_2q3v.jpg"
          alt="Hero banner"
          className="hero-img"
        />
      </header>

      <div className="main-content">
        <aside className="sidebar">
          <h3>Catalog</h3>
          <ul>
            <li onClick={() => setSelectedCategory(null)}>All</li>
            {catalogData.map((cat, index) => (
              <li key={index} onClick={() => setSelectedCategory(cat)}>
                {cat.name}
              </li>
            ))}
          </ul>
        </aside>

        <section className="products">
          <div className="filters">
            <select>
              <option>Color</option>
              <option>Red</option>
              <option>Blue</option>
              <option>Green</option>
              <option>Black</option>
              <option>White</option>
            </select>
            <select>
              <option>Size</option>
              <option>XS</option>
              <option>S</option>
              <option>M</option>
              <option>L</option>
              <option>XL</option>
            </select>
            <select>
              <option>Material</option>
              <option>Cotton</option>
              <option>Silk</option>
              <option>Denim</option>
              <option>Linen</option>
              <option>Wool</option>
            </select>
            <select>
              <option>Sort by</option>
              <option>Price: Low to High</option>
              <option>Price: High to Low</option>
              <option>Name: A-Z</option>
              <option>Name: Z-A</option>
              <option>Newest</option>
            </select>
          </div>

          {selectedCategory ? (
            <>
              <h2>{selectedCategory.name}</h2>
              <div className="product-grid">
                {selectedCategory.images.map((url, index) => (
                  <div className="product-card" key={index}>
                    <img src={url} alt={`Outfit ${index + 1}`} />
                    <h4>Look {index + 1}</h4>
                    <p>₹{1000 + index * 100}</p>
                  </div>
                ))}
              </div>
            </>
          ) : (
            <>
              <div className="product-grid">
                {products.map((product, index) => (
                  <div className="product-card" key={index}>
                    <img src={product.image} alt={product.name} />
                    <h4>{product.name}</h4>
                    <p>{product.price}</p>
                  </div>
                ))}
              </div>
              <button className="Let’s create your signature look">Let’s create your signature look.</button>
            </>
          )}
        </section>
      </div>
    </div>
  );
}

export default Dashboard;
