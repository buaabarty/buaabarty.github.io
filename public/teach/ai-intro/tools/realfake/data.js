/* 真图还是 AI 图：图片由课程仓库 工具脚本/gen_realfake_data.py 生成；破绽说明由老师看图后手写。 */
window.RF = {
 "pairs": [
  {
   "k": "piano",
   "zh": "钢琴前的手",
   "en": "Hands at the piano",
   "flaws": [
    "看琴键：真钢琴的黑键两个一组、三个一组，组与组之间空出一格。这张图左下方的黑键一个挨一个排下去，没有空格。",
    "手和手表都很自然。手指数量、关节都画对了，只靠手已经认不出来。"
   ],
   "flaws_en": [
    "Look at the keys. On a real piano the black keys come in groups of two and three with a gap between groups. Here the black keys at the lower left run on without a gap.",
    "The hands and the watch look natural. The fingers and joints are right, so the hands alone no longer give it away."
   ]
  },
  {
   "k": "street",
   "zh": "上海街角",
   "en": "A Shanghai street corner",
   "flaws": [
    "大招牌“喜姐炸串 上海炸串大王”写得清清楚楚，新模型已经能写对大字。",
    "旁边的小招牌就露了馅：几个字看着像汉字，连起来却不成词。字越小、越靠边，越容易乱。"
   ],
   "flaws_en": [
    "The big sign is perfectly readable. New models can now get large text right.",
    "The small sign next to it gives it away: the characters look Chinese but do not form words. The smaller and further out the text, the more likely it is wrong."
   ]
  },
  {
   "k": "oldman",
   "zh": "集市上的老人",
   "en": "An old man at the market",
   "flaws": [
    "这一张单看画面几乎找不到破绽：皱纹、皮肤、帽子的花纹和背景的虚化都很自然。",
    "很多同学会选错。只靠眼睛已经不够，要看图从哪里来。"
   ],
   "flaws_en": [
    "From the picture alone there is almost nothing to catch: the wrinkles, skin, cap pattern and blurred background all look natural.",
    "Many people guess wrong here. Eyes alone are not enough; ask where the picture came from."
   ]
  },
  {
   "k": "noodle",
   "zh": "一碗牛肉面",
   "en": "A bowl of beef noodles",
   "flaws": [
    "葱花段段大小相近、颜色格外鲜亮，牛肉块也个个饱满，像精心摆过的广告图。",
    "AI 图往往比真照片更干净、更整齐。这只是线索，不是证据。"
   ],
   "flaws_en": [
    "The spring onion pieces are similar in size and unusually bright, and every piece of beef is plump, like a staged advert.",
    "AI images tend to be cleaner and tidier than real photos. This is a hint, not proof."
   ]
  },
  {
   "k": "dog",
   "zh": "金毛犬",
   "en": "A golden retriever",
   "flaws": [
    "看胸口：毛里露出两小段黑色的东西，像是背带，却没有连起来，也看不到绕到身后的部分。",
    "AI 常在这种“半遮半露”的物体上出错：它画出了局部，却没有想清楚整体是什么。"
   ],
   "flaws_en": [
    "Look at the chest: two short black pieces stick out of the fur, like parts of a harness, but they do not join up or go round the body.",
    "AI often slips on half-hidden objects: it draws the visible bits without working out the whole thing."
   ]
  },
  {
   "k": "panda",
   "zh": "熊猫",
   "en": "A giant panda",
   "flaws": [
    "熊猫像人一样靠着石头坐，嘴角上扬，正对镜头，像摆好姿势拍照。",
    "毛色、石头、树叶都很真实。动作和表情“太像人”是常见线索。"
   ],
   "flaws_en": [
    "The panda sits against the rock like a person, smiling straight at the camera as if posing.",
    "The fur, rock and leaves look real. Poses and expressions that are too human are a common hint."
   ]
  },
  {
   "k": "cat",
   "zh": "猫",
   "en": "A cat",
   "flaws": [
    "看胡须：胡须又多又长，好几根一直伸到画面边缘，左右两边的数量和走向也不太对称。",
    "眼睛、毛色和光线都很自然，这一题主要靠细节。"
   ],
   "flaws_en": [
    "Look at the whiskers: there are many, very long ones, several running to the edge of the picture, and the two sides do not match well.",
    "The eyes, fur and light are natural, so this round comes down to small details."
   ]
  },
  {
   "k": "lighthouse",
   "zh": "海上灯塔",
   "en": "A lighthouse at sea",
   "flaws": [
    "这一张也几乎看不出破绽。房子、礁石和浪花的比例都合理。",
    "这类风景照最难分辨：没有手、没有字，AI 最不容易出错。"
   ],
   "flaws_en": [
    "Almost nothing gives this one away either. The buildings, rocks and waves are in proportion.",
    "Landscapes like this are the hardest: no hands, no text, little for the AI to get wrong."
   ]
  },
  {
   "k": "strawberry",
   "zh": "草莓",
   "en": "A strawberry",
   "flaws": [
    "AI 画的草莓形状标准、颜色均匀、籽排得很整齐。",
    "真照片里的草莓反而是一颗不规则的心形，看起来更“假”。真东西本来就不完美，“像不像真的”不能当判断标准。"
   ],
   "flaws_en": [
    "The AI strawberry has a textbook shape, even colour and neatly spaced seeds.",
    "The real one is an odd heart shape and looks more fake. Real things are imperfect, so “does it look real” is not a reliable test."
   ]
  },
  {
   "k": "sunflower",
   "zh": "向日葵",
   "en": "A sunflower",
   "flaws": [
    "花瓣一片片长短相近、间隔均匀，整朵花规整得像图标。",
    "真向日葵的花瓣常有卷曲、缺损和重叠。和草莓一样，“太完美”是线索。"
   ],
   "flaws_en": [
    "The petals are of similar length and evenly spaced, so the flower looks as neat as an icon.",
    "Real sunflower petals curl, tear and overlap. As with the strawberry, being too perfect is a hint."
   ]
  }
 ],
 "credits": {
  "piano": {
   "file": "Hands_playing_piano_keys.jpg",
   "license": "CC BY 4.0",
   "author": "Candeadly",
   "prompt": "Realistic, unedited smartphone photo. Close-up from the side of a young woman's hands playing an upright piano, black smartwatch on the left wrist, dark green T-shirt, warm indoor light."
  },
  "street": {
   "file": "Streets_of_Shanghai_at_night,_China,_East_Asia.jpg",
   "license": "CC BY-SA 3.0",
   "author": "Mstyslav Chernov",
   "prompt": "Realistic, unedited smartphone photo. A street corner in an old district of Shanghai at dusk, many Chinese shop signs with readable characters, people riding electric scooters, overhead wires, old apartment buildings."
  },
  "oldman": {
   "file": "Old_man_at_Ravangla_Market.jpg",
   "license": "CC BY 2.0",
   "author": "Sukanto Debnath",
   "prompt": "Realistic, unedited smartphone photo. Close-up portrait of an elderly Nepali man with a deeply wrinkled face wearing a colorful patterned topi cap at a market, looking at the camera, natural light."
  },
  "noodle": {
   "file": "Chinese_Beef_Noodle_Soup_-_中式牛肉湯麵.jpg",
   "license": "CC BY-SA 4.0",
   "author": "NeoBatfreak",
   "prompt": "Realistic, unedited smartphone photo. Top-down view of a bowl of Chinese beef noodle soup with braised beef chunks and chopped green onions, wooden chopsticks resting on the bowl and a black spoon, on a white table."
  },
  "dog": {
   "file": "Dülmen,_Hausdülmen,_Golden_Retriever_--_2022_--_5530.jpg",
   "license": "CC BY-SA 4.0",
   "author": "Dietmar Rabich",
   "prompt": "Realistic, unedited smartphone photo. A cream-colored golden retriever looking up to the side with its mouth open, outdoors, softly blurred background."
  },
  "panda": {
   "file": "Giant_Panda_2004-03-2.jpg",
   "license": "Public domain",
   "author": "Jeff Kubina",
   "prompt": "Realistic, unedited smartphone photo. A giant panda sitting on large rocks in a zoo enclosure, a tree trunk and green leaves behind it."
  },
  "cat": {
   "file": "Cat_face_in_sunlight_(Unsplash).jpg",
   "license": "CC0",
   "author": "Alicja Koczaska photosynteza",
   "prompt": "Realistic, unedited smartphone photo. Close-up of a tabby and white cat's face in warm evening sunlight, looking at the camera, dark warm background."
  },
  "lighthouse": {
   "file": "Lime_Point_Lighthouse,_SW_view.jpg",
   "license": "Public domain",
   "author": "Radomianin",
   "prompt": "Realistic, unedited smartphone photo. Aerial view of a small white lighthouse station with a red roof on a rocky point surrounded by deep blue sea."
  },
  "strawberry": {
   "file": "Strawberry_fruit_in_studio.jpg",
   "license": "Public domain",
   "author": "Paolo Neo",
   "prompt": "Realistic, unedited smartphone photo. A single large red strawberry with green leaves lying on a pale weathered wooden table, seen from above."
  },
  "sunflower": {
   "file": "Helianthus_annuusPFP.jpg",
   "license": "Public domain",
   "author": "Jebulon",
   "prompt": "Realistic, unedited smartphone photo. One sunflower among orange marigolds and green leaves in a summer garden, seen from the front."
  }
 }
};
