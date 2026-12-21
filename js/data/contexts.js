// Parallel examples for early vocabulary and contiguous forms of separable verbs.
window.ZileContexts = `
人|那个人是谁？|Nà ge rén shì shéi?|คนนั้นคือใคร
人|这里有三个人。|Zhèlǐ yǒu sān ge rén.|ที่นี่มีสามคน
口|请张开口。|Qǐng zhāngkāi kǒu.|กรุณาอ้าปาก
口|他喝了一口水。|Tā hē le yì kǒu shuǐ.|เขาดื่มน้ำหนึ่งอึก
火|火太大了。|Huǒ tài dà le.|ไฟแรงเกินไปแล้ว
火|请把火关小一点。|Qǐng bǎ huǒ guān xiǎo yìdiǎn.|ช่วยหรี่ไฟลงหน่อย
山|那座山很高。|Nà zuò shān hěn gāo.|ภูเขาลูกนั้นสูงมาก
山|我家后面有一座山。|Wǒ jiā hòumian yǒu yí zuò shān.|หลังบ้านฉันมีภูเขาหนึ่งลูก
火山|那是一座火山。|Nà shì yí zuò huǒshān.|นั่นคือภูเขาไฟลูกหนึ่ง
火山|你见过火山吗？|Nǐ jiàn guo huǒshān ma?|คุณเคยเห็นภูเขาไฟไหม
人口|这个城市有多少人口？|Zhège chéngshì yǒu duōshao rénkǒu?|เมืองนี้มีประชากรเท่าไร
人口|这里的人口不多。|Zhèlǐ de rénkǒu bù duō.|ที่นี่มีประชากรไม่มาก
从|你从哪里来？|Nǐ cóng nǎlǐ lái?|คุณมาจากไหน
众|观众都笑了。|Guānzhòng dōu xiào le.|ผู้ชมต่างก็หัวเราะ
木|这是一张木桌。|Zhè shì yì zhāng mùzhuō.|นี่คือโต๊ะไม้ตัวหนึ่ง
林|前面有一片树林。|Qiánmian yǒu yí piàn shùlín.|ข้างหน้ามีป่าอยู่ผืนหนึ่ง
森|小鸟住在森林里。|Xiǎoniǎo zhù zài sēnlín lǐ.|นกน้อยอาศัยอยู่ในป่า
休|我们周日休息。|Wǒmen zhōurì xiūxi.|พวกเราพักวันอาทิตย์
日|今天是几月几日？|Jīntiān shì jǐ yuè jǐ rì?|วันนี้เดือนอะไร วันที่เท่าไร
月|今晚的月亮很圆。|Jīnwǎn de yuèliang hěn yuán.|ดวงจันทร์คืนนี้กลมมาก
水|我要一杯水。|Wǒ yào yì bēi shuǐ.|ฉันขอน้ำหนึ่งแก้ว
明|房间很明亮。|Fángjiān hěn míngliàng.|ห้องสว่างมาก
山水|我喜欢这里的山水。|Wǒ xǐhuan zhèlǐ de shānshuǐ.|ฉันชอบวิวภูเขาและสายน้ำที่นี่
日月|日月如梭，孩子已经长大了。|Rì yuè rú suō, háizi yǐjīng zhǎngdà le.|เวลาผ่านไปเร็ว ลูกโตแล้ว
大|这个苹果很大。|Zhège píngguǒ hěn dà.|แอปเปิลลูกนี้ใหญ่มาก
小|这双鞋太小了。|Zhè shuāng xié tài xiǎo le.|รองเท้าคู่นี้เล็กเกินไป
天|天很蓝。|Tiān hěn lán.|ท้องฟ้าเป็นสีฟ้าสด
大人|大人也喜欢看动画片。|Dàrén yě xǐhuan kàn dònghuàpiàn.|ผู้ใหญ่ก็ชอบดูการ์ตูนแอนิเมชัน
大火|大火烧了三个小时。|Dàhuǒ shāo le sān ge xiǎoshí.|ไฟไหม้ใหญ่ลุกอยู่สามชั่วโมง
明天|你明天有空吗？|Nǐ míngtiān yǒu kòng ma?|พรุ่งนี้คุณว่างไหม
找钱|不用找钱了。|Bú yòng zhǎoqián le.|ไม่ต้องทอนเงินแล้ว
洗澡|我想先洗澡。|Wǒ xiǎng xiān xǐzǎo.|ฉันอยากอาบน้ำก่อน
唱歌|她喜欢唱歌。|Tā xǐhuan chànggē.|เธอชอบร้องเพลง
拍照|这里可以拍照吗？|Zhèlǐ kěyǐ pāizhào ma?|ที่นี่ถ่ายรูปได้ไหม
请假|我明天要请假。|Wǒ míngtiān yào qǐngjià.|พรุ่งนี้ฉันต้องขอลา
下雪|北京冬天常常下雪。|Běijīng dōngtiān chángcháng xiàxuě.|ฤดูหนาวที่ปักกิ่งหิมะตกบ่อย
`.trim().split('\n').map(row=>row.split('|'));
