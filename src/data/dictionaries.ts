export interface DictionaryOption {
  value: string;
  labelKey: string;
}

export const ethnicity: DictionaryOption[] = [
  { value: "Caucasian", labelKey: "dictionaries.ethnicity.caucasian" },
  {
    value: "Latin American",
    labelKey: "dictionaries.ethnicity.latin_american",
  },
  { value: "East Asian", labelKey: "dictionaries.ethnicity.east_asian" },
  { value: "South Asian", labelKey: "dictionaries.ethnicity.south_asian" },
  { value: "Black/African", labelKey: "dictionaries.ethnicity.black_african" },
  {
    value: "Middle Eastern",
    labelKey: "dictionaries.ethnicity.middle_eastern",
  },
  {
    value: "Southeast Asian",
    labelKey: "dictionaries.ethnicity.southeast_asian",
  },
  { value: "Mixed", labelKey: "dictionaries.ethnicity.mixed" },
];

export const skinTone: DictionaryOption[] = [
  { value: "very fair", labelKey: "dictionaries.skin_tone.very_fair" },
  { value: "fair", labelKey: "dictionaries.skin_tone.fair" },
  { value: "light", labelKey: "dictionaries.skin_tone.light" },
  { value: "medium", labelKey: "dictionaries.skin_tone.medium" },
  { value: "olive", labelKey: "dictionaries.skin_tone.olive" },
  { value: "tan", labelKey: "dictionaries.skin_tone.tan" },
  { value: "brown", labelKey: "dictionaries.skin_tone.brown" },
  { value: "dark brown", labelKey: "dictionaries.skin_tone.dark_brown" },
  { value: "deep dark", labelKey: "dictionaries.skin_tone.deep_dark" },
];

export const hairColor: DictionaryOption[] = [
  { value: "black", labelKey: "dictionaries.hair_color.black" },
  { value: "dark brown", labelKey: "dictionaries.hair_color.dark_brown" },
  { value: "brown", labelKey: "dictionaries.hair_color.brown" },
  { value: "light brown", labelKey: "dictionaries.hair_color.light_brown" },
  { value: "auburn", labelKey: "dictionaries.hair_color.auburn" },
  { value: "red", labelKey: "dictionaries.hair_color.red" },
  {
    value: "strawberry blonde",
    labelKey: "dictionaries.hair_color.strawberry_blonde",
  },
  { value: "blonde", labelKey: "dictionaries.hair_color.blonde" },
  {
    value: "platinum blonde",
    labelKey: "dictionaries.hair_color.platinum_blonde",
  },
  { value: "gray", labelKey: "dictionaries.hair_color.gray" },
  { value: "white", labelKey: "dictionaries.hair_color.white" },
];

export const hairLength: DictionaryOption[] = [
  { value: "bald", labelKey: "dictionaries.hair_length.bald" },
  { value: "buzz cut", labelKey: "dictionaries.hair_length.buzz_cut" },
  { value: "very short", labelKey: "dictionaries.hair_length.very_short" },
  { value: "short", labelKey: "dictionaries.hair_length.short" },
  { value: "medium", labelKey: "dictionaries.hair_length.medium" },
  {
    value: "shoulder length",
    labelKey: "dictionaries.hair_length.shoulder_length",
  },
  { value: "long", labelKey: "dictionaries.hair_length.long" },
  { value: "very long", labelKey: "dictionaries.hair_length.very_long" },
];

export const hairStyle: DictionaryOption[] = [
  { value: "straight", labelKey: "dictionaries.hair_style.straight" },
  { value: "wavy", labelKey: "dictionaries.hair_style.wavy" },
  { value: "curly", labelKey: "dictionaries.hair_style.curly" },
  { value: "coily", labelKey: "dictionaries.hair_style.coily" },
  { value: "braided", labelKey: "dictionaries.hair_style.braided" },
  { value: "ponytail", labelKey: "dictionaries.hair_style.ponytail" },
  { value: "bun", labelKey: "dictionaries.hair_style.bun" },
  { value: "afro", labelKey: "dictionaries.hair_style.afro" },
  { value: "dreadlocks", labelKey: "dictionaries.hair_style.dreadlocks" },
  { value: "pixie cut", labelKey: "dictionaries.hair_style.pixie_cut" },
  { value: "bob", labelKey: "dictionaries.hair_style.bob" },
];

export const eyeColor: DictionaryOption[] = [
  { value: "brown", labelKey: "dictionaries.eyes.brown" },
  { value: "dark brown", labelKey: "dictionaries.eyes.dark_brown" },
  { value: "hazel", labelKey: "dictionaries.eyes.hazel" },
  { value: "green", labelKey: "dictionaries.eyes.green" },
  { value: "blue", labelKey: "dictionaries.eyes.blue" },
  { value: "gray", labelKey: "dictionaries.eyes.gray" },
  { value: "amber", labelKey: "dictionaries.eyes.amber" },
  { value: "black", labelKey: "dictionaries.eyes.black" },
];

export const build: DictionaryOption[] = [
  { value: "slim", labelKey: "dictionaries.build.slim" },
  { value: "lean", labelKey: "dictionaries.build.lean" },
  { value: "average", labelKey: "dictionaries.build.average" },
  { value: "athletic", labelKey: "dictionaries.build.athletic" },
  { value: "muscular", labelKey: "dictionaries.build.muscular" },
  { value: "curvy", labelKey: "dictionaries.build.curvy" },
  { value: "heavyset", labelKey: "dictionaries.build.heavyset" },
  { value: "petite", labelKey: "dictionaries.build.petite" },
];

export const height: DictionaryOption[] = [
  { value: "very short", labelKey: "dictionaries.height.very_short" },
  { value: "short", labelKey: "dictionaries.height.short" },
  { value: "average height", labelKey: "dictionaries.height.average_height" },
  { value: "tall", labelKey: "dictionaries.height.tall" },
  { value: "very tall", labelKey: "dictionaries.height.very_tall" },
];

export const pose: DictionaryOption[] = [
  { value: "smiling warmly", labelKey: "dictionaries.pose.smiling_warmly" },
  { value: "laughing", labelKey: "dictionaries.pose.laughing" },
  {
    value: "looking at camera",
    labelKey: "dictionaries.pose.looking_at_camera",
  },
  {
    value: "leaning on each other",
    labelKey: "dictionaries.pose.leaning_on_each_other",
  },
  {
    value: "arms around shoulders",
    labelKey: "dictionaries.pose.arms_around_shoulders",
  },
  { value: "peace sign", labelKey: "dictionaries.pose.peace_sign" },
  { value: "waving", labelKey: "dictionaries.pose.waving" },
  { value: "thumbs up", labelKey: "dictionaries.pose.thumbs_up" },
  { value: "hugging", labelKey: "dictionaries.pose.hugging" },
  { value: "cheek to cheek", labelKey: "dictionaries.pose.cheek_to_cheek" },
  {
    value: "serious expression",
    labelKey: "dictionaries.pose.serious_expression",
  },
  {
    value: "playful expression",
    labelKey: "dictionaries.pose.playful_expression",
  },
];

export const location: DictionaryOption[] = [
  { value: "beach", labelKey: "dictionaries.location.beach" },
  { value: "park", labelKey: "dictionaries.location.park" },
  { value: "city street", labelKey: "dictionaries.location.city_street" },
  { value: "rooftop", labelKey: "dictionaries.location.rooftop" },
  { value: "living room", labelKey: "dictionaries.location.living_room" },
  { value: "restaurant", labelKey: "dictionaries.location.restaurant" },
  {
    value: "studio background",
    labelKey: "dictionaries.location.studio_background",
  },
  { value: "garden", labelKey: "dictionaries.location.garden" },
  { value: "mountain trail", labelKey: "dictionaries.location.mountain_trail" },
  { value: "cafe", labelKey: "dictionaries.location.cafe" },
];

export const framing: DictionaryOption[] = [
  { value: "close-up selfie", labelKey: "dictionaries.framing.close_up" },
  { value: "medium shot selfie", labelKey: "dictionaries.framing.medium_shot" },
  { value: "wide selfie", labelKey: "dictionaries.framing.wide" },
  { value: "upper body selfie", labelKey: "dictionaries.framing.upper_body" },
  { value: "full body selfie", labelKey: "dictionaries.framing.full_body" },
];

export const lighting: DictionaryOption[] = [
  {
    value: "natural daylight",
    labelKey: "dictionaries.lighting.natural_daylight",
  },
  { value: "golden hour", labelKey: "dictionaries.lighting.golden_hour" },
  {
    value: "soft studio lighting",
    labelKey: "dictionaries.lighting.soft_studio",
  },
  {
    value: "dramatic side lighting",
    labelKey: "dictionaries.lighting.dramatic_side",
  },
  { value: "neon lights", labelKey: "dictionaries.lighting.neon_lights" },
  { value: "overcast", labelKey: "dictionaries.lighting.overcast" },
  {
    value: "indoor warm lighting",
    labelKey: "dictionaries.lighting.indoor_warm",
  },
  { value: "backlit", labelKey: "dictionaries.lighting.backlit" },
];

export const upperClothing: DictionaryOption[] = [
  { value: "t-shirt", labelKey: "dictionaries.upper_clothing.t_shirt" },
  { value: "polo shirt", labelKey: "dictionaries.upper_clothing.polo_shirt" },
  { value: "dress shirt", labelKey: "dictionaries.upper_clothing.dress_shirt" },
  { value: "hoodie", labelKey: "dictionaries.upper_clothing.hoodie" },
  { value: "sweater", labelKey: "dictionaries.upper_clothing.sweater" },
  { value: "tank top", labelKey: "dictionaries.upper_clothing.tank_top" },
  { value: "blouse", labelKey: "dictionaries.upper_clothing.blouse" },
  { value: "jacket", labelKey: "dictionaries.upper_clothing.jacket" },
  { value: "suit jacket", labelKey: "dictionaries.upper_clothing.suit_jacket" },
  { value: "crop top", labelKey: "dictionaries.upper_clothing.crop_top" },
  { value: "bare chest", labelKey: "dictionaries.upper_clothing.bare_chest" },
  {
    value: "no upper clothing",
    labelKey: "dictionaries.upper_clothing.no_upper_clothing",
  },
];

export const lowerClothing: DictionaryOption[] = [
  { value: "jeans", labelKey: "dictionaries.lower_clothing.jeans" },
  { value: "shorts", labelKey: "dictionaries.lower_clothing.shorts" },
  { value: "trousers", labelKey: "dictionaries.lower_clothing.trousers" },
  { value: "skirt", labelKey: "dictionaries.lower_clothing.skirt" },
  { value: "dress pants", labelKey: "dictionaries.lower_clothing.dress_pants" },
  { value: "sweatpants", labelKey: "dictionaries.lower_clothing.sweatpants" },
  { value: "mini skirt", labelKey: "dictionaries.lower_clothing.mini_skirt" },
  { value: "maxi skirt", labelKey: "dictionaries.lower_clothing.maxi_skirt" },
  { value: "leggings", labelKey: "dictionaries.lower_clothing.leggings" },
];

export const textCarrier: DictionaryOption[] = [
  {
    value: "upper clothing",
    labelKey: "dictionaries.text_carrier.upper_clothing",
  },
  {
    value: "wall in background",
    labelKey: "dictionaries.text_carrier.wall_in_background",
  },
  { value: "balloons", labelKey: "dictionaries.text_carrier.balloons" },
  { value: "decoration", labelKey: "dictionaries.text_carrier.decoration" },
  { value: "cake", labelKey: "dictionaries.text_carrier.cake" },
];

export const prop: DictionaryOption[] = [
  { value: "sunglasses", labelKey: "dictionaries.prop.sunglasses" },
  { value: "hat", labelKey: "dictionaries.prop.hat" },
  { value: "phone", labelKey: "dictionaries.prop.phone" },
  { value: "drink", labelKey: "dictionaries.prop.drink" },
  { value: "flowers", labelKey: "dictionaries.prop.flowers" },
  { value: "flag", labelKey: "dictionaries.prop.flag" },
  { value: "umbrella", labelKey: "dictionaries.prop.umbrella" },
  { value: "guitar", labelKey: "dictionaries.prop.guitar" },
  { value: "camera", labelKey: "dictionaries.prop.camera" },
  { value: "book", labelKey: "dictionaries.prop.book" },
];

export const dictionaries = {
  ethnicity,
  skinTone,
  hairColor,
  hairLength,
  hairStyle,
  eyeColor,
  build,
  height,
  pose,
  location,
  framing,
  lighting,
  upperClothing,
  lowerClothing,
  textCarrier,
  prop,
};
