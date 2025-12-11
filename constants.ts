import { StylePreset } from './types';

export const STYLE_PRESETS: StylePreset[] = [
  {
    id: 'cartoon',
    name: 'كرتون ثلاثي الأبعاد',
    description: 'تحويل الصورة إلى نمط أفلام الرسوم المتحركة ثلاثية الأبعاد',
    thumbnailUrl: 'https://picsum.photos/id/10/200/200',
    prompt: 'Transform this image into a high-quality 3D rendered cartoon style, like a modern animated movie character. Smooth lighting, vibrant colors, cute and expressive features.'
  },
  {
    id: 'sketch',
    name: 'رسم بالقلم الرصاص',
    description: 'تحويل الصورة إلى رسم تخطيطي فني',
    thumbnailUrl: 'https://picsum.photos/id/20/200/200',
    prompt: 'Create a black and white pencil sketch of this image. High detail, artistic shading, rough paper texture look.'
  },
  {
    id: 'cyberpunk',
    name: 'سايبر بانك',
    description: 'نمط مستقبلي مع أضواء نيون',
    thumbnailUrl: 'https://picsum.photos/id/30/200/200',
    prompt: 'Reimagine this image in a futuristic Cyberpunk style. Neon lights (pink and blue), high contrast, dark rainy atmosphere, futuristic technology elements.'
  },
  {
    id: 'oil_painting',
    name: 'لوحة زيتية',
    description: 'نمط اللوحات الزيتية الكلاسيكية',
    thumbnailUrl: 'https://picsum.photos/id/40/200/200',
    prompt: 'Transform this image into a classic oil painting. Visible brush strokes, rich textures, artistic lighting, masterpiece style.'
  },
  {
    id: 'pixel_art',
    name: 'بيكسل آرت',
    description: 'نمط الألعاب القديمة 8-بت',
    thumbnailUrl: 'https://picsum.photos/id/50/200/200',
    prompt: 'Convert this image into 16-bit pixel art style. Retro game aesthetic, limited color palette, blocky details.'
  },
  {
    id: 'origami',
    name: 'اوريغامي',
    description: 'فن طي الورق',
    thumbnailUrl: 'https://picsum.photos/id/60/200/200',
    prompt: 'Recreate the subject of this image as an Origami paper craft. Folded paper textures, sharp edges, paper art style.'
  },
  {
    id: 'watercolor',
    name: 'ألوان مائية',
    description: 'رسم ناعم بالألوان المائية',
    thumbnailUrl: 'https://picsum.photos/id/70/200/200',
    prompt: 'Transform into a soft watercolor painting. Pastel colors, paper texture bleeding, artistic and dreamy atmosphere.'
  },
  {
    id: 'clay',
    name: 'صلصال',
    description: 'نمط تشكيل الطين (Claymation)',
    thumbnailUrl: 'https://picsum.photos/id/80/200/200',
    prompt: 'Make this look like a claymation stop-motion model. Plasticine texture, soft rounded edges, miniature photography look.'
  },
  {
    id: 'blue_ink_sketch',
    name: 'رسم بالحبر الأزرق',
    description: 'رسم واقعي بالحبر الأزرق على ورق دفتر',
    thumbnailUrl: 'https://picsum.photos/id/90/200/200',
    prompt: 'Draw a sketch in blue ink/pencil Photographic style of the person or people, with a face or faces matching the reference image provided - Keep all facial features, proportions, and expressions exactly the same. Use different shades of blue ink with fine details and thin lines, drawn on the background of a notebook page. Show a right hand holding a pen and eraser near the sketch, as if the artist is still working.'
  },
  {
    id: 'night_walk',
    name: 'نزهة ليلية',
    description: 'جو ليلي غامض مع أضواء دافئة',
    thumbnailUrl: 'https://picsum.photos/id/128/200/200',
    prompt: 'Transform the subject into a contemplative 11-year-old boy walking in a dimly lit street at night. Warm golden streetlights casting long shadows on cobblestones and old bricks. Simple comfortable clothes, radiating inner peace. Soft lamp reflections dancing on the ground and walls, mysterious and calm atmosphere. High contrast between faint glow and surrounding darkness.'
  },
  {
    id: 'modern_leather',
    name: 'أناقة جلدية عصرية',
    description: 'فتى بملابس عصرية وسترة جلدية في إضاءة منزلية',
    thumbnailUrl: 'https://picsum.photos/id/177/200/200',
    prompt: 'Generate an image of an 11-year-old boy designed with extreme precision. Wearing a genuine leather jacket, tight shalwar kameez, and an elegant belt. No circular decorations. Wearing sandals. Modern fashionable style with styled hair (hair iron/curler look). Background is a home interior with backlighting effects acting as the light source. Photorealistic and detailed.'
  },
  {
    id: 'dramatic_bw',
    name: 'بورتريه درامي أسود وأبيض',
    description: 'بورتريه سينمائي عالي التباين مع إضاءة جانبية وخلفية سوداء',
    thumbnailUrl: 'https://picsum.photos/id/100/200/200',
    prompt: 'Intense, hyper-realistic portrait in close-up and black-and-white, with high-contrast cinematic side lighting that highlights the facial features and beard definition (if present), creating strong, dramatic shadows. The subject maintains a steady, confident gaze upward toward a dark, empty space. The scene conveys mystery, supported by a fully black, minimalist background. Every detail appears in 4K resolution, faithfully preserving the facial structure, hair texture, and authenticity of the original photograph.'
  },
  {
    id: 'oil_masterpiece',
    name: 'تحفة زيتية متقنة',
    description: 'تحويل الرسومات الزيتية إلى أعمال فنية عالية الجودة',
    thumbnailUrl: 'https://images.unsplash.com/photo-1579783902614-a3fb39279c0f?auto=format&fit=crop&w=400&h=400',
    prompt: 'Transform this image into a sophisticated, high-end oil painting masterpiece. Refine the brushstrokes to be expressive yet precise. Enhance the texture, lighting, and color depth to create a gallery-quality fine art piece. Keep the handmade feel but with professional execution.'
  },
  {
    id: 'refined_watercolor',
    name: 'ألوان مائية رقمية',
    description: 'تحويل الرسومات اليدوية إلى فن رقمي متقن',
    thumbnailUrl: 'https://images.unsplash.com/photo-1582201942988-13e60e4556ee?auto=format&fit=crop&w=400&h=400',
    prompt: 'Transform this manual watercolor sketch into a refined digital artwork. Keep the essence of the original strokes but clean up imperfections, enhance the colors, sharpen the details, and give it a professional digital art finish. High resolution, artistic, polished watercolor style.'
  },
  {
    id: 'professional_realism',
    name: 'واقعية احترافية',
    description: 'تحويل الصورة إلى نسخة طبيعية وواقعية بدقة عالية',
    thumbnailUrl: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=400&h=400',
    prompt: 'Transform the provided reference image into a polished and high-quality version, appearing natural, realistic, and professionally enhanced. High fidelity, photorealistic, 8k resolution, cinematic lighting, sharp details.'
  },
  {
    id: 'wooden_carving',
    name: 'نحت خشبي فاخر',
    description: 'قاعدة مكتب خشبية مع نحت ثلاثي الأبعاد وخط ديواني',
    thumbnailUrl: 'https://images.unsplash.com/photo-1611090001007-440266fb65eb?auto=format&fit=crop&w=400&h=400',
    prompt: 'Transform the subject into a luxurious handcrafted wooden desk ornament. The person\'s face is realistically carved in 3D relief into a rich, polished wooden base. Next to it is a matching wooden pen holder. Deeply engraved Diwani Arabic calligraphy text "الاستاذ مالك غويل" is integrated into the wood design. High-end product photography, warm lighting, detailed wood grain texture, professional office aesthetic.'
  },
  {
    id: 'hdr_glow',
    name: 'بورتريه HDR درامي',
    description: 'إضاءة زرقاء وبرتقالية مع تأثير توهج ومظهر سينمائي',
    thumbnailUrl: 'https://images.unsplash.com/photo-1492633423870-43d1cd2775eb?auto=format&fit=crop&w=400&h=400',
    prompt: 'Create a close-up portrait of the person in the uploaded image, ensuring the facial features remain exactly the same without any alteration. Apply dramatic blue and orange lighting, casting bold, directional shadows on the face. Tight composition framing the head and upper torso. The subject should look calm and contemplative. Apply an HDR technique with a soft glow effect, high contrast, and cinematic atmosphere.'
  }
];