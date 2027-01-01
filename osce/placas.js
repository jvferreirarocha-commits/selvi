// Imagens de referência de outros pacientes. Cada reprodução mantém a licença da fonte.
// O navegador carrega apenas a imagem solicitada durante o atendimento.
const staticAssets=(()=>{
 const catalog={
  p87: {"title": "Angio-TC · corte axial", "credit": "© 2024 H.-H. Liu, C.-B. Chang, Y.-S. Chen, C.-F. Kuo, C.-Y. Lin, C.-Y. Ma e L.-J. Wang · Diagnostics 2025, 15, 12, fig. 1B", "license": "CC BY 4.0", "licenseURL": "https://creativecommons.org/licenses/by/4.0/", "source": "https://doi.org/10.3390/diagnostics15010012", "note": "Recorte do painel B da figura 1 e conversão para WebP sem perdas, preservando a resolução do painel."},
  p88: {"title": "ECG · 12 derivações", "credit": "James Heilman, MD", "license": "CC BY-SA 3.0", "licenseURL": "https://creativecommons.org/licenses/by-sa/3.0/", "source": "https://commons.wikimedia.org/wiki/File:PericarditisECG.JPG", "note": "Redução proporcional para 2.200 px de largura e conversão para WebP."},
  p91: {"title": "ECG · durante a crise", "credit": "Ewingdo", "license": "CC BY-SA 4.0", "licenseURL": "https://creativecommons.org/licenses/by-sa/4.0/", "source": "https://commons.wikimedia.org/wiki/File:ECG_AVNRT_181_bpm.jpg", "note": "Wikimedia Commons · traçado de referência de outro paciente. Conversão para WebP na resolução original."},
  p92: {"title": "Sedimento urinário · microscopia", "credit": "Ajay Kumar Chaurasiya", "license": "CC BY 4.0", "licenseURL": "https://creativecommons.org/licenses/by/4.0/", "source": "https://commons.wikimedia.org/wiki/File:Granular_Casts_in_Urine_Microscopy.jpg", "note": "Wikimedia Commons · campo representativo. Ajuste de resolução e conversão para WebP."},
  p93: {"title": "TC de tórax · janela pulmonar", "credit": "Yale Rosen", "license": "CC BY-SA 2.0", "licenseURL": "https://creativecommons.org/licenses/by-sa/2.0/", "source": "https://commons.wikimedia.org/wiki/File:CT_scan_in_usual_interstitial_pneumonia_(UIP).jpg", "note": "Wikimedia Commons · corte axial de referência. Ajuste de resolução e conversão para WebP."},
  p95: {"title": "Órbitas · séries de ressonância", "credit": "ICON2022", "source": "https://commons.wikimedia.org/wiki/File:Case-3-mri.png", "license": "CC BY-SA 4.0", "licenseURL": "https://creativecommons.org/licenses/by-sa/4.0/", "note": "Wikimedia Commons · exame de referência convertido para WebP."},
  p95f: {"title": "Fundo de olho · ambos os olhos", "credit": "ICON2022", "source": "https://commons.wikimedia.org/wiki/File:Optic_Neuritis.png", "license": "CC BY-SA 4.0", "licenseURL": "https://creativecommons.org/licenses/by-sa/4.0/", "note": "Wikimedia Commons · exame de referência convertido para WebP."},

  p03: {"title":"Tórax · frontal","credit":"Braegel","source":"https://commons.wikimedia.org/wiki/File:Kerley_b_lines.jpg","license":"CC BY-SA 3.0","licenseURL":"https://creativecommons.org/licenses/by-sa/3.0/","note":"Wikimedia Commons · versão web em WebP, com ajuste de resolução quando necessário."},
  p08: {"title":"Tórax · frontal","credit":"James Heilman, MD","source":"https://commons.wikimedia.org/wiki/File:COPD.JPG","license":"CC BY-SA 3.0","licenseURL":"https://creativecommons.org/licenses/by-sa/3.0/","note":"Wikimedia Commons · versão web em WebP, com ajuste de resolução quando necessário."},
  p09: {"title":"Tórax · perfil","credit":"Jmh649 (James Heilman, MD)","source":"https://commons.wikimedia.org/wiki/File:RLLpneumonia.PNG","license":"CC BY-SA 3.0","licenseURL":"https://creativecommons.org/licenses/by-sa/3.0/","note":"Wikimedia Commons · versão web em WebP, com ajuste de resolução quando necessário."},
  p10: {"title":"Angio-TC pulmonar · axial","credit":"Bernd Brägelmann (Braegel), cortesia do Dr. Martin Steinhoff","source":"https://commons.wikimedia.org/wiki/File:Ct_lungenembolie.0001.jpg","license":"CC BY-SA 3.0","licenseURL":"https://creativecommons.org/licenses/by-sa/3.0/","note":"Wikimedia Commons · versão web em WebP, com ajuste de resolução quando necessário."},
  p11: {"title":"Tórax · anteroposterior","credit":"CDC · Public Health Image Library #2543","source":"https://commons.wikimedia.org/wiki/File:Tuberculosis-x-ray.jpg","license":"Domínio público (EUA)","licenseURL":"https://phil.cdc.gov/Details.aspx?pid=2543","note":"Wikimedia Commons · versão web em WebP, com ajuste de resolução quando necessário."},
  p13: {"title":"Crânio · axial sem contraste","credit":"Shazia Mirza e Sankalp Gokhale","source":"https://commons.wikimedia.org/wiki/File:CT_of_insular_ribbon_sign.png","license":"CC BY 4.0","licenseURL":"https://creativecommons.org/licenses/by/4.0/","note":"Wikimedia Commons · versão web em WebP, com ajuste de resolução quando necessário."},
  p27: {"title":"Abdome · axial","credit":"James Heilman, MD","source":"https://commons.wikimedia.org/wiki/File:Appendicitis.png","license":"CC BY-SA 4.0","licenseURL":"https://creativecommons.org/licenses/by-sa/4.0/","note":"Wikimedia Commons · versão web em WebP, com ajuste de resolução quando necessário."},
  p29: {"title":"Abdome · axial e coronal","credit":"Hellerhoff","source":"https://commons.wikimedia.org/wiki/File:Bridenileus_mit_Hungerdarm_75M_-_CT_axial_und_coronar_KM_pv_-_001.jpg","license":"CC BY-SA 4.0","licenseURL":"https://creativecommons.org/licenses/by-sa/4.0/","note":"Wikimedia Commons · versão web em WebP, com ajuste de resolução quando necessário."},
  p30: {"title":"Abdome · axial e coronal","credit":"Hellerhoff","source":"https://commons.wikimedia.org/wiki/File:Divertikulitis_des_deszendosigmoidalen_Uebergangs_ohne_Perforation_und_ohne_Abszess_60W_-_CT_KM_pv_-_001.jpg","license":"CC BY-SA 4.0","licenseURL":"https://creativecommons.org/licenses/by-sa/4.0/","note":"Wikimedia Commons · versão web em WebP, com ajuste de resolução quando necessário."},
  p34: {"title":"Abdome · axial sem contraste","credit":"James Heilman, MD","source":"https://commons.wikimedia.org/wiki/File:KidneyStone.JPG","license":"CC BY-SA 3.0","licenseURL":"https://creativecommons.org/licenses/by-sa/3.0/","note":"Wikimedia Commons · versão web em WebP, com ajuste de resolução quando necessário."},
  p44: {"title":"Joelhos · frontal","credit":"NP2025","source":"https://commons.wikimedia.org/wiki/File:Varus_Knee_Osteoarthritis_Xray.jpg","license":"CC BY-SA 4.0","licenseURL":"https://creativecommons.org/licenses/by-sa/4.0/","note":"Wikimedia Commons · versão web em WebP, com ajuste de resolução quando necessário."},
  p46: {"title":"Sacroilíacas · frontal","credit":"Nevit Dilmen","source":"https://commons.wikimedia.org/wiki/File:Rad_1300096.JPG","license":"CC BY-SA 3.0","licenseURL":"https://creativecommons.org/licenses/by-sa/3.0/","note":"Wikimedia Commons · versão web em WebP, com ajuste de resolução quando necessário."}
 }
 const extras={
  p12:['Fundoscopia · olho esquerdo','Fundus_photograph_of_normal_left_eye.jpg','Mikael Häggström','CC0'],
  p15:['Otoscopia · ouvido esquerdo','Normal_Left_Tympanic_Membrane.jpg','Michael Hawke, MD','CC BY-SA 4.0'],
  p24:['Duodeno · histologia','Coeliac_path.jpg','Samir, English Wikipedia','CC BY-SA 3.0'],
  p25:['Colonoscopia · mucosa','Ulcerative_colitis.jpg','Sebb (atribuição presumida)','CC BY-SA 3.0'],
  p26:['Endoscopia · duodeno','DU_2.jpg','Samir Grover','CC BY-SA 4.0'],
  p40:['Pelve · composição tricolor de RM','Trichromatic_Color_MRI_of_ovarian_cysts_(cropped_for_endometrioma).jpg','Nevit Dilmen','CC BY-SA 3.0'],
  p42:['Líquido sinovial · luz polarizada','Gout_-_monosodium_urate_crystals_in_joint_fluid_(1).jpg','Ed Uthman','CC BY 2.0']
 }
 for(const [key,[title,file,credit,license]] of Object.entries(extras)){
  const licenseURL='https://creativecommons.org/'+(license==='CC0'?'publicdomain/zero/1.0/':'licenses/'+(license.includes('SA')?'by-sa':'by')+'/'+license.slice(-3)+'/')
  catalog[key]={title,credit,license,licenseURL,source:'https://commons.wikimedia.org/wiki/File:'+file,note:'Wikimedia Commons · conversão para WebP e ajuste para a web.'}
 }
 for(const [id,item] of Object.entries(catalog))item.image='osce/atlas/'+id.slice(1)+'.webp'
 return catalog
})()
const recordings={
  "p52": {
    "source": "https://www.thepocusatlas.com/bowel/ring-of-fire-sign-in-appendicitis",
    "credit": "Renato Tambelli · The POCUS Atlas",
    "license": "CC BY-NC 4.0",
    "licenseURL": "https://creativecommons.org/licenses/by-nc/4.0/",
    "note": "Corte transversal com Doppler na fossa ilíaca direita. A medida do caso é ilustrada na simulação. Referência de outro paciente. Conversão para MP4 e ajuste de quadro."
  },
  "p49": {
    "source": "https://www.thepocusatlas.com/dvt/popliteal-dvt",
    "credit": "Christopher Paulo, DO · The POCUS Atlas",
    "license": "CC BY-NC 4.0",
    "licenseURL": "https://creativecommons.org/licenses/by-nc/4.0/",
    "note": "Compressão venosa na fossa poplítea. A lateralidade é do caso simulado. Referência de outro paciente. Conversão para MP4 e ajuste de quadro."
  },
  "p51": {
    "source": "https://www.thepocusatlas.com/softtissuemsk/cellulitis",
    "credit": "Carlo Zamora, DO · The POCUS Atlas",
    "license": "CC BY-NC 4.0",
    "licenseURL": "https://creativecommons.org/licenses/by-nc/4.0/",
    "note": "Varredura dos tecidos superficiais da perna. Referência de outro paciente. Conversão para MP4 e ajuste de quadro."
  },
  "p28": {
    "source": "https://www.thepocusatlas.com/hepatobiliary/cholelithiasis-impacted-stone",
    "credit": "Felipe Urriola P. · The POCUS Atlas",
    "license": "CC BY-NC 4.0",
    "licenseURL": "https://creativecommons.org/licenses/by-nc/4.0/",
    "note": "Foco no colo da vesícula. A espessura da parede e o líquido ao redor são ilustrados na simulação. Referência de outro paciente. Conversão para MP4 e ajuste de quadro."
  },
  "p23": {
    "source": "https://www.thepocusatlas.com/hepatobiliary/cholelithiasis-multiple-stones",
    "credit": "Felipe Urriola P. · The POCUS Atlas",
    "license": "CC BY-NC 4.0",
    "licenseURL": "https://creativecommons.org/licenses/by-nc/4.0/",
    "note": "Varredura da vesícula em dois planos. Referência de outro paciente. Conversão para MP4 e ajuste de quadro."
  },
  "p37": {
    "source": "https://www.thepocusatlas.com/obgyn/tubal-ectopic-pregnancy",
    "credit": "Robert Jones, DO, FACEP · The POCUS Atlas",
    "license": "CC BY-NC 4.0",
    "licenseURL": "https://creativecommons.org/licenses/by-nc/4.0/",
    "note": "Região anexial direita em janela abdominal complementar ao exame transvaginal. A vesícula vitelínica e o líquido livre são ilustrados na simulação. Referência de outro paciente. Conversão para MP4 e ajuste de quadro."
  }
}
