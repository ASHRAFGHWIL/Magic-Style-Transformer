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
    prompt: 'Create a close-up portrait of the person in the uploaded image, ensuring the facial features remain exactly the same without any alteration. Apply dramatic blue and orange lighting, casting bold, directional shadows on the face. Tight composition framing the head and upper torso. The subject should look calm and contemplative. Apply an HDR technique with a soft glow effect, high contrast, and cinematic atmosphere. Add a subtle, pulsing bloom effect specifically around the highlights of the dramatic blue and orange lighting to enhance the cinematic feel.'
  },
  {
    id: 'minimalist_line',
    name: 'رسم خطي ناعم',
    description: 'رسم دقيق بالأبيض والأسود مع إضاءة سينمائية وتأثير توهج',
    thumbnailUrl: 'https://images.unsplash.com/photo-1515462277126-2dd0c162007a?auto=format&fit=crop&w=400&h=400',
    prompt: 'Transform the image into a black and white close-up. Focus on a fine line drawing style with contouring, light texture, and smooth texture. Minimalist and pure background. Cinematic lighting, soft contrast, shallow depth of field. Mood: Emotional realism, gentle pleasure, slight melancholic character. Crucial: Keep the facial features exactly as they are in the original photo. Apply an HDR technique with a soft glow effect to the final result.'
  },
  {
    id: 'napoli_fan',
    name: 'مشجع نابولي',
    description: 'صورة واقعية بقميص نابولي أمام ملعب سان باولو',
    thumbnailUrl: 'https://images.unsplash.com/photo-1504305754058-2f08ccd89a0a?auto=format&fit=crop&w=400&h=400',
    prompt: 'Create a hyper-realistic image of a stylish young boy, using exactly the same face and features as the uploaded reference image - this is crucial, do not alter facial identity. He is posing on an outdoor path in front of the San Paolo Stadium fan gate. Attire: Napoli 2000s jersey with club logo details, black jeans, white sneakers, dark sunglasses, and a light blue sports watch. Background: Enthusiastic fans entering the stadium, blue fireworks, and light blue flags with the club logo. Camera specs: 70mm, f/2.0, ISO 120, shutter speed 1/400s. Focus on realistic fabric textures and skin details. The image must be photorealistic, not an illustration. Apply an HDR technique with a soft glow effect to enhance the atmosphere.'
  },
  {
    id: 'alahly_fan',
    name: 'مشجع الأهلي',
    description: 'صورة واقعية بقميص الأهلي أمام ستاد القاهرة',
    thumbnailUrl: 'https://images.unsplash.com/photo-1518091043069-c96929972bb0?auto=format&fit=crop&w=400&h=400',
    prompt: 'Create a hyper-realistic image of a stylish young boy, using exactly the same face and features as the uploaded reference image - this is crucial, do not alter facial identity. He is posing on an outdoor path in front of the Cairo International Stadium fan gate. Attire: Al Ahly SC 2000s jersey (Red) with club logo details and a large "Sony" global brand promotional logo on the belly area, black jeans, white sneakers, dark sunglasses, and a sports watch. Background: Enthusiastic fans entering the stadium to cheer for Al Ahly, red fireworks, and red flags with the club logo. Camera specs: 70mm, f/2.0, ISO 120, shutter speed 1/400s. Focus on realistic fabric textures and skin details. The image must be photorealistic, not an illustration. Apply an HDR technique with a soft glow effect to enhance the atmosphere.'
  },
  {
    id: 'colorful_racer',
    name: 'متسابق الألوان',
    description: 'غلام ينطلق بدراجة سباق فاخرة في جو مليء بالحيوية والألوان',
    thumbnailUrl: 'https://images.unsplash.com/photo-1541625602330-2277a4c46182?auto=format&fit=crop&w=400&h=400',
    prompt: 'Generate a breathtaking, ultra-detailed cinematic shot of an 11-year-old boy sprinting on a top-tier luxury racing bicycle. The composition is dynamic, low-angle, capturing the intensity of speed. The color palette is a striking triad of Crimson Red, Electric Blue, and Canary Yellow, integrated seamlessly into the boy\'s professional jersey, the sleek aerodynamic bike frame, and the motion-blurred environment. The lighting is dramatic, possibly golden hour, casting gleams on the metallic bike parts. The boy has a focused, determined expression. The image should look like a high-budget sports commercial, 8k resolution, photorealistic, with impeccable attention to texture and color harmony.'
  },
  {
    id: 'alahly_studio_2005',
    name: 'أناقة الأهلي 2005',
    description: 'جلسة تصوير استوديو بقميص الأهلي الكلاسيكي',
    thumbnailUrl: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=400&h=400',
    prompt: 'A hyper-realistic 4K studio shot of a stylish young boy standing confidently against a red background in the Al Ahly SC studio. Shot from a slightly high angle. He is wearing the official Al Ahly SC 2004-2005 season jersey, dark sweatpants, and black and white sneakers. He is adjusting his black sunglasses with one hand while looking directly at the camera, his other hand in his pocket. He wears a white cap featuring bold "Al Ahly" text and the vintage club logo. Soft studio lighting, smooth shadows, rich tones of red, blue, and yellow. High-end editorial style, shallow depth of field, fine details, cinematic aesthetic.'
  },
  {
    id: 'london_graffiti',
    name: 'جرافيتي لندن',
    description: 'جلسة تصوير في مقهى لندني بقميص ليفربول وخلفية جرافيتي',
    thumbnailUrl: 'https://images.unsplash.com/photo-1517799094727-6344742845c6?auto=format&fit=crop&w=400&h=400',
    prompt: 'Generate a captivating, cinematic, hyper-realistic image of a stylish young boy sitting on a wooden chair in a London cafe, using exactly the same face and features as the uploaded reference image. He is wearing the Liverpool FC 2025 season jersey, white Puma sweatpants, modern amber-tinted sunglasses, and a stylish sports watch. He looks relaxed with one hand in his pocket, projecting calm, confidence, and mystery. Warm golden sunlight strikes from the side, casting dramatic shadows and highlighting his facial structure. The background is a brick wall featuring a large, distinct graffiti mural, creating a warm, inviting urban atmosphere. Focus on fabric textures (jersey and pants). High-end photography, shallow depth of field, earthy tones, 8k resolution.'
  },
  {
    id: 'cairo_graffiti',
    name: 'جرافيتي القاهرة',
    description: 'مشجع أهلاوي أنيق بملابس كابا أمام جدار جرافيتي',
    thumbnailUrl: 'https://images.unsplash.com/photo-1499781350541-7783f6c6a0c8?auto=format&fit=crop&w=400&h=400',
    prompt: 'Generate a captivating, cinematic, hyper-realistic image of a stylish young boy leaning against a graffiti wall in Cairo, using exactly the same face and features as the uploaded reference image. There is large, distinct graffiti text "Al-Ahly fan" in dark orange and black on the wall. He is wearing a Kappa sports jersey featuring the 2025 African Champions League logo, black Kappa sweatpants, modern amber-tinted sunglasses, and a stylish sports watch. He looks relaxed with one hand in his pocket, projecting calm, confidence, and mystery. Warm golden sunlight strikes from the side, casting dramatic shadows and highlighting his jawline and cheekbones. The background is a wall with graffiti art, creating a warm, inviting urban atmosphere. Focus on fabric textures. High-end photography, shallow depth of field, earthy tones, hyper-realistic skin, 8k resolution.'
  },
  {
    id: 'barcelona_2003',
    name: 'أناقة برشلونة 2003',
    description: 'غلام أنيق في مدريد بقميص برشلونة الكلاسيكي',
    thumbnailUrl: 'https://images.unsplash.com/photo-1511551203524-9a24350a5771?auto=format&fit=crop&w=400&h=400',
    prompt: 'Generate a specific Ultra High Definition (UHD) image of a stylish young boy standing casually against a wall in Madrid under bright daylight, using exactly the same face and features as the uploaded reference image. He is wearing the FC Barcelona 2003 season jersey, dark grey slightly loose pants or faded jeans, blue Nike sneakers, and Dior sunglasses. Posture: Hands in pockets, legs crossed for a modern elegant look. Atmosphere: Stylish, modern, professional portrait. Camera settings: 70mm, f/2.0, ISO 120, shutter speed 1/400s. Focus on realistic fabric textures and hyper-realistic skin details. The image must be a photorealistic photograph, not an illustration or artistic drawing. Negative prompt: messy clothes, blurry face, illustration, drawing, blurry clothes.'
  },
  {
    id: 'professional_caricature',
    name: 'كاريكاتير احترافي',
    description: 'رسم رقمي ببدلة رسمية وعلم مصر بأسلوب فيكتور',
    thumbnailUrl: 'https://images.unsplash.com/photo-1544717305-2782549b5136?auto=format&fit=crop&w=400&h=400',
    prompt: 'Create a professional, high-quality digital caricature of the person in the image. The subject is a boy with dark hair, wearing black-framed glasses, a dark suit jacket, and a black-and-white striped tie. He has a wide, toothy smile. The style is detailed vector art/digital illustration with clean lines, vibrant colors, and strong highlights against a solid white background. Add a small lapel pin with the Egyptian flag and an eagle/star on the suit. Keep the facial likeness recognizable but stylized as a caricature.'
  },
  {
    id: 'neon_rain_driver',
    name: 'سائق المطر والنيون',
    description: 'غلام في سيارة كلاسيكية ليلاً تحت المطر وإضاءة النيون',
    thumbnailUrl: 'https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&w=400&h=400',
    prompt: 'A handsome boy sitting in the driver\'s seat of a classic car, viewed from a slightly high angle outside the windshield, face perfectly clear (using the same face and features). He is wearing a black leather jacket over a white shirt, hands resting on the steering wheel. Inside, black leather seats in the back, driver\'s seat, and passenger seat, with a prominent gear shift stick. The scene takes place at night under rain, with red and blue neon light reflecting on the car\'s wet surfaces and windows. Soft cinematic lighting on the boy\'s face makes him look lost and unfocused, delicate features clearly drawn. Realistic raindrops streak the windshield, light fog remains, slightly melancholic atmosphere. The boy\'s facial expressions remain remarkably realistic.'
  },
  {
    id: 'egyptian_charity',
    name: 'فاعل خير في مصر',
    description: 'غلام يوزع الطعام على الأطفال والقطط في شارع مصري بأسلوب سينمائي',
    thumbnailUrl: 'https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?auto=format&fit=crop&w=400&h=400',
    prompt: 'A cinematic, heartwarming image of an Egyptian boy (using the exact face/features from the source image) wearing a black polo shirt and dark trousers, sitting on a curb in a typical Egyptian street. He is smiling warmly while distributing bags of food to small, happy Egyptian children who are gathering around him. Two cats are seen eating alongside them. The lighting suggests early morning or late afternoon (golden hour) with a warm glow. The scene captures a realistic, touching moment on an Egyptian sidewalk with high detail and cinematic depth.'
  },
  {
    id: 'ferrari_driver',
    name: 'سائق فيراري',
    description: 'غلام في سيارة فيراري فاخرة ليلاً مع مقاعد حمراء وأضواء نيون',
    thumbnailUrl: 'https://images.unsplash.com/photo-1580273916550-e323be2ed5d6?auto=format&fit=crop&w=400&h=400',
    prompt: 'A handsome boy sitting in the driver\'s seat of a luxury Ferrari car, viewed from a slightly high angle from outside the windshield, and his face is perfectly clear (keeping original identity). He wears a black leather jacket over a white shirt, hands resting on the steering wheel. Inside, the car features red leather seats in the back, driver\'s seat, and passenger seat. The scene unfolds at night under rain, with red and blue neon light reflecting on the car\'s wet surfaces and windows. Soft cinematic lighting on the boy\'s face makes him look happy and focused, his delicate features clearly drawn. Realistic raindrops trickle down the windshield, and a light fog remains, slightly melancholic atmosphere. The boy\'s facial expressions remain remarkably realistic.'
  },
  {
    id: 'shubra_toktok',
    name: 'سائق توك توك في شبرا',
    description: 'فتى يقود توك توك في شوارع شبرا وقت الغروب',
    thumbnailUrl: 'https://images.unsplash.com/photo-1501633512347-19a716c02606?auto=format&fit=crop&w=400&h=400',
    prompt: 'Cinematic 8K shot of a 12-year-old boy (keeping facial features of source image) driving a black Toktok in Shubra, Cairo. Warm sunset colors, dust particles glowing in light, vibrant urban energy, authentic Egyptian street texture, reflections on the Toktok\'s metallic body, slight camera shake for realism, shallow depth of field, expressive mood, narrative atmosphere.'
  },
  {
    id: 'shubra_honda',
    name: 'سائق هوندا في شبرا',
    description: 'فتى يقود موتوسايكل هوندا حديث في شوارع شبرا وقت الغروب',
    thumbnailUrl: 'https://images.unsplash.com/photo-1558981403-c5f9899a28bc?auto=format&fit=crop&w=400&h=400',
    prompt: 'Cinematic 8K shot of a 12-year-old boy (keeping facial features of source image) driving a modern black Honda motorcycle in Shubra, Cairo. Warm sunset colors, dust particles glowing in light, vibrant urban energy, authentic Egyptian street texture, reflections on the motorcycle\'s metallic body, slight camera shake for realism, shallow depth of field, expressive mood, narrative atmosphere.'
  },
  {
    id: 'shubra_bicycle',
    name: 'دراجة هوندا في شبرا',
    description: 'فتى يقود دراجة هوائية هوندا في شوارع شبرا',
    thumbnailUrl: 'https://images.unsplash.com/photo-1532298229144-0ec0c57e3681?auto=format&fit=crop&w=400&h=400',
    prompt: 'A cinematic 8K shot of a 12-year-old boy (keeping facial features of source image) riding a brand-new black and red Honda bicycle in Shubra, Cairo. Warm sunset hues, dust particles glowing in the light, vibrant urban energy, an authentic Egyptian streetscape, reflections on the bicycle\'s metal frame, subtle camera shake for realism, shallow depth of field, expressive mood, and a narrative atmosphere.'
  }
];