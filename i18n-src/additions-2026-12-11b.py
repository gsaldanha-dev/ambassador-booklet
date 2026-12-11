import json
K=['The people who lead the school. For everyday things, start with your tutor.','The Head of School is Andrew VanderMeulen and the Head of Secondary is Victor Calzada. Luciana Brandespim is the Pastoral Coordinator, and Mirjam Berghuis looks after Personalised Learning and Safeguarding. See their photos so you know who they are.']
T={'pt':['As pessoas que lideram a escola. Para as coisas do dia a dia, comece pelo seu tutor.','O Head of School é o Andrew VanderMeulen e o Head of Secondary é o Victor Calzada. A Luciana Brandespim é a Pastoral Coordinator, e a Mirjam Berghuis cuida de Personalised Learning e Safeguarding. Veja as fotos para saber quem são.'],
'es':['Las personas que dirigen el colegio. Para lo del día a día, empieza por tu tutor.','El Head of School es Andrew VanderMeulen y el Head of Secondary es Victor Calzada. Luciana Brandespim es la Pastoral Coordinator, y Mirjam Berghuis se ocupa de Personalised Learning y Safeguarding. Mira sus fotos para saber quiénes son.'],
'fr':['Les personnes qui dirigent l’école. Pour le quotidien, commence par ton tuteur.','Le Head of School est Andrew VanderMeulen et le Head of Secondary est Victor Calzada. Luciana Brandespim est la Pastoral Coordinator, et Mirjam Berghuis s’occupe du Personalised Learning et du Safeguarding. Regarde leurs photos pour savoir qui ils sont.'],
'ja':['学校をリードする人たち。毎日のことは、まずチューターに聞こう。','Head of School は Andrew VanderMeulen、Head of Secondary は Victor Calzada です。Luciana Brandespim は Pastoral Coordinator、Mirjam Berghuis は Personalised Learning と Safeguarding の担当です。写真で顔を覚えておこう。'],
'ko':['학교를 이끄는 사람들. 일상적인 일은 먼저 튜터에게 물어보세요.','Head of School은 Andrew VanderMeulen, Head of Secondary는 Victor Calzada예요. Luciana Brandespim은 Pastoral Coordinator이고, Mirjam Berghuis는 Personalised Learning과 Safeguarding을 맡고 있어요. 사진으로 얼굴을 익혀 두세요.']}
for l,v in T.items():
    p=f'/home/claude/ambassador-booklet/web/i18n/{l}.json'; d=json.load(open(p)); d.update(dict(zip(K,v)))
    json.dump(d,open(p,'w'),ensure_ascii=False,separators=(',',':'))
print('ok')
# 11/12 later: faces moved to the top of Who to ask; strings 'Nobody expects you… start with your tutor.' and 'Where to start' added inline (see commit).
