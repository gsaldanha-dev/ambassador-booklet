# Faces to know (11/12).
import json
K=['Faces to know','Head of School','Head of Secondary','Pastoral Coordinator','Personalised Learning and Safeguarding']
T={
'pt':['Rostos para conhecer','Head of School (diretor da escola)','Head of Secondary (diretor do Secondary)','Pastoral Coordinator (coordenadora de bem-estar)','Personalised Learning e Safeguarding (apoio à aprendizagem e proteção)'],
'es':['Caras que conocer','Head of School (director del colegio)','Head of Secondary (director de Secondary)','Pastoral Coordinator (coordinadora de bienestar)','Personalised Learning y Safeguarding (apoyo al aprendizaje y protección)'],
'fr':['Des visages à connaître','Head of School (chef d’établissement)','Head of Secondary (directeur du Secondary)','Pastoral Coordinator (coordinatrice du bien-être)','Personalised Learning et Safeguarding (soutien à l’apprentissage et protection)'],
'ja':['知っておきたい人たち','Head of School（校長）','Head of Secondary（Secondary 部長）','Pastoral Coordinator（生活・ウェルビーイング担当）','Personalised Learning・Safeguarding（学習支援・子どもの保護）'],
'ko':['알아 두면 좋은 사람들','Head of School (교장)','Head of Secondary (Secondary 부장)','Pastoral Coordinator (생활·웰빙 담당)','Personalised Learning·Safeguarding (학습 지원·아동 보호)'],
}
for l,v in T.items():
    assert len(v)==len(K)
    p=f'/home/claude/ambassador-booklet/web/i18n/{l}.json'; d=json.load(open(p)); d.update(dict(zip(K,v)))
    json.dump(d,open(p,'w'),ensure_ascii=False,separators=(',',':'))
print('ok')
