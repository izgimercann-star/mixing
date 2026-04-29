import { AudioElement } from '../types';

export const audioElements: AudioElement[] = [
  {
    id: 'eq',
    title: 'Equalizer (EQ)',
    icon: 'Activity',
    shortDesc: 'Frekans dengesini düzenlemek için kullanılır.',
    longDesc: 'EQ, belirli frekans aralıklarını güçlendirmenize (boost) veya zayıflatmanıza (cut) olanak tanır. Mix içinde enstrümanların birbirini maskelemesini önlemek ve her şeye yer açmak için en temel araçtır.',
    youtubeId: 'fS7fbi9PueY',
    howToUse: [
      'Gereksiz düşük frekansları temizlemek için High-Pass Filter (HPF) kullanın.',
      'Sert ve kulak tırmalayan frekansları "sweep" yöntemiyle bulup kısın.',
      'Tonu parlatmak için 5-10kHz civarında geniş bir "high shelf" deneyin.',
      'Enstrümanların çakıştığı yerlerde birini artırırken diğerini aynı bölgeden kısın.'
    ],
    tips: [
      'Küçük değişiklikler yapın. 3dB genellikle yeterlidir.',
      'Her zaman "önce kes, sonra artır" kuralını hatırla.',
      'EQ yaparken mixin tamamını dinlemeyi ihmal etme.'
    ],
    recommendations: [
      { name: 'Nova', brand: 'TDR', isFree: true, description: 'Harika bir dinamik EQ.' },
      { name: 'MEqualizer', brand: 'MeldaProduction', isFree: true, description: 'Çok fonksiyonlu ve görsel destekli.' },
      { name: 'Pro-Q 3', brand: 'FabFilter', isFree: false, description: 'Endüstri standardı, en iyi görsel arayüz.' }
    ]
  },
  {
    id: 'comp',
    title: 'Kompresör (Compressor)',
    icon: 'ArrowDownNarrowWide',
    shortDesc: 'Dinamik aralığı kontrol etmek ve sesi sabitlemek için kullanılır.',
    longDesc: 'Kompresör, sesin en yüksek ve en alçak kısımları arasındaki farkı azaltır. Bu sayede seslerin mix içinde daha istikrarlı ve "yukarıda" kalmasını sağlar.',
    youtubeId: 'yO0S8GkO9X0',
    howToUse: [
      'Threshold: Kompresörün ne zaman devreye geri döneceğini belirler.',
      'Ratio: Sesin ne kadar sıkıştırılacağını belirler (Örn: 4:1).',
      'Attack: Sesin başlangıcını ne kadar koruyacağınızı ayarlar.',
      'Release: Sesi ne kadar süre basılı tutacağını ayarlar.'
    ],
    tips: [
      'Vocaller için yavaş attack, hızlı release genellikle iyi başlar.',
      'Vuruş (punch) istiyorsan attack süresini artır.',
      'Gain Reduction (GR) metresine bakarak ne kadar ezdiğini takip et.'
    ],
    recommendations: [
      { name: 'Kotelnikov', brand: 'TDR', isFree: true, description: 'Ultra temiz mastering kompresörü.' },
      { name: 'MCompressor', brand: 'MeldaProduction', isFree: true, description: 'Öğrenmek için harika dalga formu görseli.' },
      { name: 'CLA-76', brand: 'Waves', isFree: false, description: 'Klasik analog karakterli hızlı kompresör.' }
    ]
  },
  {
    id: 'reverb',
    title: 'Reverb',
    icon: 'Waves',
    shortDesc: 'Sese derinlik ve mekan hissi katar.',
    longDesc: 'Reverb, sesin kapalı bir odada, geniş bir salonda veya bir katedraldeymiş gibi duyulmasını sağlar. Sesleri mixin "arkasına" itmek veya onlara bir alan kazandırmak için kullanılır.',
    youtubeId: '8F8yXm_S96o',
    howToUse: [
      'Hall reverb: Büyük ve derin alanlar için.',
      'Plate reverb: Vocaller ve trampetler (snare) için klasik seçim.',
      'Room reverb: Daha doğal ve küçük oda hissiyatı için.',
      'Predelay: Orijinal sesle reverb arasına zaman koyarak netliği koruyun.'
    ],
    tips: [
      'Reverb çok fazla olursa her şey birbirine karışır (muddy).',
      'Reverb kanalına EQ atarak gereksiz basları kesin (Abbey Road Trick).',
      'Aux/Send kanalı kurarak reverb kullanmayı alışkanlık edin.'
    ],
    recommendations: [
      { name: 'Valhalla Supermassive', brand: 'Valhalla DSP', isFree: true, description: 'Muazzam geniş reverb ve delayler.' },
      { name: 'OrilRiver', brand: 'Denis Tihanov', isFree: true, description: 'Çok kaliteli bir ücretsiz oda simülatörü.' },
      { name: 'Pro-R', brand: 'FabFilter', isFree: false, description: 'Çok doğal ve ayarlanması kolay.' }
    ]
  },
  {
    id: 'delay',
    title: 'Delay (Eko)',
    icon: 'Repeat',
    shortDesc: 'Sesin tekrar etmesini sağlayarak ritmik derinlik katar.',
    longDesc: 'Delay, sesin belirli zaman aralıklarıyla tekrarlanmasıdır. Reverb kadar alanı doldurmadan sesin kuyruğunu uzatmak ve ritmik elementler eklemek için mükemmeldir.',
    youtubeId: 'k78LqYvK10Y',
    howToUse: [
      'Feedback: Tekrar sayısını belirler.',
      'Ping-pong: Sesi sağ ve sol arasında gidip getirir.',
      'Tempo Sync: DAW temponuzla delay vuruşlarını eşitler.'
    ],
    tips: [
      'Quarter note (1/4) vuruşlar genellikle en güvenli başlangıçtır.',
      'Düşük feedback ile sese bir "aura" katabilirsin.',
      'Delay sesini mixin içinde çok yüksek tutma, ana sesi gölgelemesin.'
    ],
    recommendations: [
      { name: 'ValhallaFreqEcho', brand: 'Valhalla DSP', isFree: true, description: 'Basit ama etkili psikedelik delay.' },
      { name: 'Baby Comeback', brand: 'Baby Audio', isFree: true, description: '4 farklı analog modu olan harika bir dealy.' },
      { name: 'EchoBoy', brand: 'Soundtoys', isFree: false, description: 'Dünyanın en çok tercih edilen delay plugini.' }
    ]
  },
  {
    id: 'limiter',
    title: 'Limiter',
    icon: 'ArrowUpToLine',
    shortDesc: 'Mastering aşamasında son ses seviyesini belirler.',
    longDesc: 'Limiter, çok yüksek ratio değerine sahip bir kompresör gibidir. Hiçbir sesin belirlenen "Ceiling" (Tavan) seviyesini geçmesine izin vermez. Sesin patlamasını önler ve sesi ticari seviyelere çıkarır.',
    youtubeId: '7784q8p6qP0',
    howToUse: [
      'Ceiling: Maksimum ses seviyesini -0.1 veya -1.0 dB olarak ayarla.',
      'Gain/Threshold: Sesi tavan seviyesine çarpana kadar yavaşça artır.',
      'Release: Sıkıştırmadan çıkış hızını belirler.'
    ],
    tips: [
      'Sesi çok fazla limitera zorlamak dinamikleri öldürür (Loudness War).',
      'Master kanalının en son plugini her zaman limiter olmalı.',
      'Ekranda "Gain Reduction"ın 2-3dB\'den fazla olmamasına dikkat et (genellikle).'
    ],
    recommendations: [
      { name: 'Limiter No6', brand: 'VladG', isFree: true, description: 'Çok detaylı ve profesyonel bir ücretsiz limiter.' },
      { name: 'Barricade', brand: 'ToneBoosters', isFree: true, description: 'Temiz ve şeffaf sonuçlar.' },
      { name: 'Pro-L 2', brand: 'FabFilter', isFree: false, description: 'Mastering için vazgeçilmez, modern standart.' }
    ]
  },
  {
    id: 'saturation',
    title: 'Saturation (Doygunluk)',
    icon: 'Flame',
    shortDesc: 'Sese sıcaklık, harmonik ve karakter katar.',
    longDesc: 'Saturation, sesi hafifçe bozarak (distortion) harmonikler ekler. Bu, sesin daha "analog" ve "dolgun" duyulmasını sağlar. Mixin içinden fırlaması gereken enstrümanlar için idealdir.',
    youtubeId: 'q7z8pX_Gz4Y',
    howToUse: [
      'Drive/Amount: Harmonik miktarını ayarlar.',
      'Color/Tone: Saturationın hangi frekanslara odaklanacağını seçer.',
      'Dry/Wet: Paralel işlem yaparak orijinal sesi koruyun.'
    ],
    tips: [
      'Düşük miktarlarda kullanıldığında sese "yapıştırıcı" etkisi verir.',
      'Dijital mixlerin "soğukluğunu" kırmak için harikadır.',
      'Davullarda trampeti parlatmak için mükemmel sonuç verir.'
    ],
    recommendations: [
      { name: 'Softube Saturation Knob', brand: 'Softube', isFree: true, description: 'Tek tuşlu, efsanevi basit bir plugin.' },
      { name: 'IVGI', brand: 'Klanghelm', isFree: true, description: 'Harika bir analog konsol saturation simülatörü.' },
      { name: 'Decapitator', brand: 'Soundtoys', isFree: false, description: 'Klasik analog saturation canavarı.' }
    ]
  }
];
