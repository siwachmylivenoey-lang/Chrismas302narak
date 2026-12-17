// Snowfall
const canvas=document.getElementById('snow'),ctx=canvas.getContext('2d');let w,h,flakes=[];
function resize(){const d=Math.min(devicePixelRatio||1,2);w=innerWidth;h=innerHeight;canvas.width=w*d;canvas.height=h*d;canvas.style.width=w+'px';canvas.style.height=h+'px';ctx.setTransform(d,0,0,d,0,0);flakes=Array.from({length:Math.min(110,Math.floor(w/8))},()=>({x:Math.random()*w,y:Math.random()*h,r:.6+Math.random()*2,s:.5+Math.random()*1.3,o:.25+Math.random()*.55,dx:Math.random()-.5}));}
function snow(){ctx.clearRect(0,0,w,h);for(const f of flakes){ctx.beginPath();ctx.arc(f.x,f.y,f.r,0,Math.PI*2);ctx.fillStyle=`rgba(255,250,238,${f.o})`;ctx.fill();f.y+=f.s;f.x+=f.dx*.35+Math.sin(f.y*.012)*.15;if(f.y>h+5){f.y=-5;f.x=Math.random()*w;}if(f.x>w+5)f.x=-5;if(f.x< -5)f.x=w+5;}requestAnimationFrame(snow);}
addEventListener('resize',resize);resize();snow();
// Mobile navigation
const hamb=document.getElementById('hamb'),nav=document.getElementById('nav');hamb.addEventListener('click',()=>nav.classList.toggle('open'));nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>nav.classList.remove('open')));

// 20-question quiz
const questions=[
['วันคริสต์มาสเฉลิมฉลองเหตุการณ์ใด?',['การประสูติของพระเยซู','การขึ้นปีใหม่','การเก็บเกี่ยว','วันขอบคุณพระเจ้า'],0,'คริสต์มาสเป็นวันฉลองการประสูติของพระเยซูคริสต์'],
['วันคริสต์มาสที่นิยมฉลองในคริสต์ศาสนาตะวันตกคือวันใด?',['1 มกราคม','25 ธันวาคม','14 กุมภาพันธ์','31 ธันวาคม'],1,'วันที่ 25 ธันวาคมเป็นวันที่ใช้กันอย่างแพร่หลาย'],
['คำว่า Christmas มีรากจากคำใด?',['Cristes mæsse','Carols night','Christ tree','Merry feast'],0,'มาจากภาษาอังกฤษเก่า หมายถึงพิธีมิสซาของพระคริสต์'],
['พระคัมภีร์ระบุวันประสูติของพระเยซูไว้อย่างแน่นอนหรือไม่?',['ระบุ 25 ธันวาคม','ระบุ 1 มกราคม','ไม่ได้ระบุวันที่แน่นอน','ระบุ 6 มกราคม'],2,'พระคัมภีร์ไม่ได้บอกวันที่ประสูติอย่างแน่นอน'],
['ซานตาคลอสมีความเชื่อมโยงกับบุคคลใดในประวัติศาสตร์?',['นักบุญนิโคลัส','นักบุญเปโตร','นักบุญพอล','นักบุญออกัสติน'],0,'เรื่องเล่าซานตาคลอสเชื่อมโยงกับนักบุญนิโคลัส'],
['ต้นคริสต์มาสมักเป็นต้นไม้ลักษณะใด?',['ต้นไม้แห้ง','ต้นไม้เขียวชอุ่ม','ต้นกระบองเพชร','ต้นปาล์ม'],1,'นิยมใช้ต้นไม้เขียวชอุ่ม เช่น สน'],
['สีใดเป็นสีที่พบได้บ่อยในการตกแต่งคริสต์มาส?',['ม่วงและส้ม','แดงและเขียว','ฟ้าและดำ','ชมพูและเทา'],1,'แดงและเขียวเป็นคู่สีที่นิยมในเทศกาล'],
['เพลงที่ร้องในช่วงคริสต์มาสเรียกโดยทั่วไปว่าอะไร?',['เพลงบลูส์','เพลงแครอล','เพลงโอเปรา','เพลงแจ๊ส'],1,'Christmas carols คือเพลงที่ร้องในเทศกาลคริสต์มาส'],
['ของตกแต่งที่นิยมแขวนไว้หน้าประตูคืออะไร?',['พวงหรีดคริสต์มาส','ธงกีฬา','โคมลอย','ระฆังวัด'],0,'พวงหรีดคริสต์มาสเป็นของตกแต่งประตูที่นิยม'],
['เทศกาลคริสต์มาสเกี่ยวข้องกับคุณค่าใด?',['การแบ่งปันและความรัก','การแข่งขัน','การสะสมเงิน','การเดินทางเท่านั้น'],0,'การให้ ความรัก และสันติสุขเป็นคุณค่าที่สื่อถึงเทศกาล'],
['ซานตาคลอสตามภาพจำมักสวมชุดสีใด?',['น้ำเงิน','แดง','ม่วง','ดำ'],1,'ภาพจำสมัยใหม่มักเป็นชุดสีแดงขอบขาว'],
['ประเทศใดอยู่ในทวีปยุโรป?',['ญี่ปุ่น','บราซิล','เยอรมนี','ออสเตรเลีย'],2,'เยอรมนีเป็นหนึ่งในประเทศยุโรปที่มีธรรมเนียมคริสต์มาสเก่าแก่'],
['สิ่งใดมักใส่ไว้ในถุงเท้าคริสต์มาสตามธรรมเนียม?',['ของขวัญ','ทราย','ใบไม้','หิน'],0,'ถุงเท้าคริสต์มาสใช้ใส่ของขวัญหรือขนม'],
['วันที่ 6 มกราคมเกี่ยวข้องกับธรรมเนียมคริสต์มาสของคริสตจักรใดบางแห่ง?',['อาร์มีเนีย','ญี่ปุ่น','ไทย','บราซิล'],0,'คริสตจักรอาร์มีเนียบางส่วนฉลองในวันที่ 6 มกราคม'],
['คำว่า Noel มักใช้เกี่ยวข้องกับเทศกาลใด?',['สงกรานต์','คริสต์มาส','ฮาโลวีน','วาเลนไทน์'],1,'Noel เป็นอีกคำที่ใช้เรียกคริสต์มาส'],
['ฉากการประสูติจำลองเรื่องราวใด?',['การเดินทางของซานต้า','การประสูติของพระเยซู','การสร้างต้นคริสต์มาส','การร้องเพลง'],1,'ฉากการประสูติแสดงเหตุการณ์ตามเรื่องราวคริสต์ศาสนา'],
['แสงเทียนและไฟประดับสื่อถึงสิ่งใดได้บ่อย?',['ความมืด','แสงสว่างและความหวัง','ฤดูร้อน','การเก็บเกี่ยว'],1,'แสงไฟมักสื่อถึงความหวังและความสว่าง'],
['เทศกาลคริสต์มาสเป็นวันสำคัญของศาสนาใด?',['พุทธศาสนา','คริสต์ศาสนา','ฮินดู','ชินโต'],1,'คริสต์มาสเป็นวันสำคัญของคริสต์ศาสนา'],
['กิจกรรมใดเป็นธรรมเนียมที่พบได้ในช่วงคริสต์มาส?',['มอบของขวัญ','เล่นสาดน้ำ','จุดประทัดปีใหม่เท่านั้น','แข่งเรือ'],0,'การมอบของขวัญเป็นธรรมเนียมที่แพร่หลาย'],
['ข้อใดเป็นการส่งต่อบรรยากาศคริสต์มาสที่ดี?',['แบ่งปันและช่วยเหลือผู้อื่น','ทำลายของตกแต่ง','ทิ้งขยะ','ทะเลาะกัน'],0,'การแบ่งปันและช่วยเหลือกันเป็นหัวใจหนึ่งของเทศกาล']
];
let order=[],index=0,score=0,answered=false,review=[];
const $=id=>document.getElementById(id);
function begin(){order=questions.map((_,i)=>i);index=0;score=0;review=[];$('quizStart').classList.add('hidden');$('quizResult').classList.add('hidden');$('quizPlay').classList.remove('hidden');render();}
function render(){answered=false;const q=questions[order[index]];$('qCount').textContent=`ข้อ ${index+1} / 20`;$('scoreNow').textContent=`คะแนน ${score}`;$('progress').style.width=((index+1)/20*100)+'%';$('question').textContent=q[0];$('feedback').textContent='';$('nextQuestion').classList.add('hidden');$('answers').innerHTML='';q[1].forEach((a,i)=>{const b=document.createElement('button');b.className='answer';b.textContent=String.fromCharCode(65+i)+'. '+a;b.addEventListener('click',()=>choose(i));$('answers').appendChild(b);});}
function choose(choice){if(answered)return;answered=true;const q=questions[order[index]],buttons=[...$('answers').children];buttons.forEach((b,i)=>{b.disabled=true;if(i===q[2])b.classList.add('correct');if(i===choice&&choice!==q[2])b.classList.add('wrong');});const ok=choice===q[2];if(ok)score++;review.push({q:q[0],chosen:q[1][choice],correct:q[1][q[2]],ok,why:q[3]});$('scoreNow').textContent=`คะแนน ${score}`;$('feedback').textContent=ok?'✓ ถูกต้อง! '+q[3]:'✕ ยังไม่ถูก คำตอบคือ “'+q[1][q[2]]+'” — '+q[3];$('nextQuestion').classList.remove('hidden');$('nextQuestion').textContent=index===19?'ดูผลคะแนน 🏆':'ข้อต่อไป →';}
function next(){index++;if(index>=20){finish();return;}render();}
function finish(){$('quizPlay').classList.add('hidden');$('quizResult').classList.remove('hidden');$('finalScore').textContent=`${score} / 20`;let msg=score>=18?'ยอดเยี่ยม! คุณเป็นผู้เชี่ยวชาญคริสต์มาส':score>=14?'เก่งมาก! คุณรู้เรื่องคริสต์มาสดี':score>=10?'ทำได้ดี! ลองอ่านประวัติเพิ่มเติมอีกนิด':'ลองอ่านเนื้อหาในเว็บไซต์แล้วเล่นอีกครั้งนะ';$('resultText').textContent=msg;$('answerReview').innerHTML='';review.forEach((r,i)=>{const p=document.createElement('p');p.textContent=`${i+1}. ${r.ok?'✓':'✕'} ${r.q} คำตอบ: ${r.correct}`;$('answerReview').appendChild(p);});}
$('startQuiz').addEventListener('click',begin);$('nextQuestion').addEventListener('click',next);$('restartQuiz').addEventListener('click',begin);
