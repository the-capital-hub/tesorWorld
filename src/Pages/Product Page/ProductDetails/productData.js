// Starter catalogue: replace sample details with verified Tesor World product data.
const categories = [
  ["mandir-001","wooden-home-mandir","Traditional Wooden Home Mandir","Mandir","TW-MAN-001","/images/products/mandir/wooden-home-mandir.webp"],
  ["brass-001","brass-ganesha-idol","Brass Ganesha Decorative Idol","Brass","TW-BRS-001","/images/products/brass/brass-ganesha-idol.webp"],
  ["sofa-001","verona-3-seater-sofa","Verona Three Seater Sofa","Sofa","TW-SOF-001","/images/products/sofa/verona-3-seater-sofa.webp"],
  ["garden-001","designer-garden-planter","Designer Garden Planter","Garden","TW-GDN-001","/images/products/garden/designer-garden-planter.webp"],
  ["wall-decor-001","sunburst-decorative-mirror","Sunburst Decorative Mirror","Wall Décor","TW-WAL-001","/images/products/wall-decor/sunburst-decorative-mirror.webp"],
  ["fragrance-001","luxury-aromatic-candle","Luxury Home Fragrance","Home Fragrances","TW-FRG-001","/images/products/fragrance/luxury-aromatic-candle.webp"],
  ["curtain-001","textured-linen-curtain","Textured Curtain","Curtains & Blinds","TW-CUR-001","/images/products/curtains/textured-linen-curtain.webp"],
  ["furniture-001","modern-lounge-chair","Modern Lounge Chair","Furniture","TW-FUR-001","/images/products/furniture/modern-lounge-chair.webp"],
  ["tableware-001","premium-dinner-set","Premium Dinner Set","Tableware","TW-TAB-001","/images/products/tableware/premium-dinner-set.webp"],
  ["wallpaper-001","botanical-wallpaper","Botanical Designer Wallpaper","Wallpaper","TW-WALP-001","/images/products/wallpaper/botanical-wallpaper.webp"],
  ["painting-001","abstract-modern-wall-art","Abstract Modern Wall Art","Paintings","TW-PNT-001","/images/products/paintings/abstract-modern-wall-art.webp"],
  ["flooring-001","natural-oak-wooden-flooring","Natural Oak Wooden Flooring","Wooden Flooring","TW-FLR-001","/images/products/flooring/natural-oak-wooden-flooring.webp"],
  ["mattress-001","memory-foam-mattress","Memory Foam Mattress","Mattress","TW-MAT-001","/images/products/mattress/memory-foam-mattress.webp"]
];

const variantMap = {
  Mandir: { Finish: ["As shown"], Size: ["Please enquire"] },
  Brass: { Finish: ["As shown"], Size: ["Please enquire"] },
  Sofa: { Upholstery: ["Please enquire"], Colour: ["Please enquire"], Configuration: ["Three seater"] },
  Garden: { Size: ["Please enquire"], Colour: ["Please enquire"] },
  "Wall Décor": { Finish: ["Please enquire"], Size: ["Please enquire"] },
  "Home Fragrances": { Fragrance: ["Please enquire"], Size: ["Please enquire"] },
  "Curtains & Blinds": { Fabric: ["Please enquire"], Colour: ["Please enquire"], Size: ["Please enquire"] },
  Furniture: { Material: ["Please enquire"], Colour: ["Please enquire"] },
  Tableware: { Set: ["Please enquire"], Colour: ["Please enquire"] },
  Wallpaper: { Pattern: ["Please enquire"], Finish: ["Please enquire"] },
  Paintings: { Size: ["Please enquire"], Frame: ["Please enquire"] },
  "Wooden Flooring": { Finish: ["Please enquire"], Shade: ["Please enquire"] },
  Mattress: { Size: ["Please enquire"], Firmness: ["Please enquire"] }
};

const productData = categories.map(([id, slug, name, category, sku, image]) => ({
  id, slug, name, category, sku, price: null, oldPrice: null,
  availability: "Enquire for availability",
  shortDescription: `Explore this ${category.toLowerCase()} selection from Tesor World.`,
  description: `Discover ${name} from Tesor World. Contact our team to confirm product specifications, available options, dimensions, finish and current availability before ordering.`,
  images: [image],
  variants: variantMap[category],
  specifications: [
    ["Category", category],
    ["Material", "Please confirm with our team"],
    ["Dimensions", "Please enquire"],
    ["Colour / Finish", "Please enquire"],
    ["SKU", sku]
  ],
  features: ["Product details and available options can be confirmed on enquiry."],
  care: "Care instructions depend on the confirmed product material and finish. Please request product specific guidance."
}));

export default productData;
