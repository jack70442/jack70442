
export const SPACES = [
  {
    id: 1,
    name: "the MEDIAN",
    region: "North",
    city: "台北市",
    district: "中山區",
    type: "前衛身心靈體驗",
    description: "城市中的未來道場。透過瑜伽、冥想、舞蹈與聲光裝置，引領你向內探索神聖的平衡。",
    image: "https://images.unsplash.com/photo-1595867865212-9c36209b5527?auto=format&fit=crop&w=800&q=80",
    features: ["光影瑜伽", "銅鑼浴", "肢體流動"],
    teachers: ["Stella", "Jay"]
  },
  {
    id: 2,
    name: "鑫喜文創",
    region: "North",
    city: "台北市",
    district: "中山區",
    type: "共享空間 & 講座",
    description: "匯聚身心靈老師的交流聚落。提供舒適的課程場地與定期身心靈小聚，連結人脈與能量。",
    image: "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=800&q=80",
    features: ["身心靈小聚", "場地租借", "商務交流"],
    teachers: ["Guest Masters"]
  },
  {
    id: 3,
    name: "文山氣功療癒中心",
    region: "North",
    city: "台北市",
    district: "文山區",
    type: "氣功 & 養生",
    description: "隱身於景美的傳統養生秘境。透過氣功導引與經絡調理，找回身體原本的自癒力。",
    image: "https://images.unsplash.com/photo-1512402927289-54d929837c75?auto=format&fit=crop&w=800&q=80",
    features: ["養生氣功", "經絡拍打", "VIP調理"],
    teachers: ["Master Li"]
  },
  {
    id: 4,
    name: "森呼吸聚落",
    region: "Central",
    city: "台中市",
    district: "西區",
    type: "聲音療癒",
    description: "以聲音為媒介，連結內在頻率，適合尋求深層平靜的靈魂。",
    image: "https://images.unsplash.com/photo-1515023115689-589c33041697?auto=format&fit=crop&w=800&q=80",
    features: ["銅鑼浴", "手碟教學", "身心工作坊"],
    teachers: ["David", "Ariel"]
  },
  {
    id: 5,
    name: "海角秘境 Retreat",
    region: "East",
    city: "花蓮縣",
    district: "壽豐鄉",
    type: "僻靜 & 養生",
    description: "遠離塵囂，面對太平洋的整全療癒中心，提供住宿與長課程。",
    image: "https://images.unsplash.com/photo-1544367563-12123d8966cd?auto=format&fit=crop&w=800&q=80",
    features: ["三天兩夜僻靜", "阿育吠陀", "日出瑜伽"],
    teachers: ["Sara", "Guest Masters"]
  },
];

export const SERVICES = [
  { id: 101, name: "光影流動瑜伽 (60min)", price: 800, memberPrice: 600, spaceId: 1 },
  { id: 102, name: "身心靈創業小聚", price: 500, memberPrice: 350, spaceId: 2 },
  { id: 103, name: "一對一氣功調理 (90min)", price: 2000, memberPrice: 1500, spaceId: 3 },
  { id: 104, name: "銅鑼浴體驗 (60min)", price: 800, memberPrice: 600, spaceId: 4 },
  { id: 105, name: "週末僻靜套票", price: 8800, memberPrice: 6800, spaceId: 5 },
];

export const TEACHERS = [
  { name: "Stella", specialty: "流動瑜伽", spaces: ["台北-the MEDIAN"] },
  { name: "David", specialty: "聲音療癒", spaces: ["台北-鑫喜", "台中-森呼吸"] },
  { name: "Master Li", specialty: "氣功導引", spaces: ["台北-文山"] },
];

export const colors = {
  primary: 'teal-600',
  primaryLight: 'teal-50',
  primaryHover: 'teal-700',
  secondary: 'orange-300', 
  bgLight: 'stone-50', 
  textDark: 'stone-800',
  textLight: 'stone-500',
};
