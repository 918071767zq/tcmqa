// 自动生成 - 所有卷题目数据
const QUESTIONS_DATA = {
  "volumes": [
    {
      "id": "卷一",
      "title": "八纲定性卷",
      "subtitle": "所有人必答，先辨阴阳、表里、寒热、虚实",
      "description": "大方向对了，治疗才不会走偏",
      "required": true,
      "color": "#8B4513",
      "sections": [
        {
          "title": "阴阳定性（最根本的分界）",
          "color": "#8B4513",
          "questions": [
            {
              "num": 1,
              "text": "您整体是偏\"热\"还是偏\"寒\"？",
              "multi": false,
              "options": [
                {
                  "letter": "A",
                  "text": "怕热、手脚心热、爱吃凉的"
                },
                {
                  "letter": "B",
                  "text": "怕冷、手脚冰凉、爱吃热的"
                },
                {
                  "letter": "C",
                  "text": "无明显倾向"
                }
              ],
              "note": "➤ 热证→阳证；寒证→阴证"
            },
            {
              "num": 2,
              "text": "您的情绪/精神整体是偏\"兴奋\"还是\"低沉\"？",
              "multi": false,
              "options": [
                {
                  "letter": "A",
                  "text": "烦躁、爱发火、失眠多梦"
                },
                {
                  "letter": "B",
                  "text": "懒言、没精神、爱静不爱动"
                },
                {
                  "letter": "C",
                  "text": "不明显"
                }
              ],
              "note": null
            },
            {
              "num": 3,
              "text": "您的面色/气色整体偏红还是偏白/青白？",
              "multi": false,
              "options": [
                {
                  "letter": "A",
                  "text": "面红、唇红、眼睛充血"
                },
                {
                  "letter": "B",
                  "text": "面色苍白/萎黄/青白"
                },
                {
                  "letter": "C",
                  "text": "基本正常"
                }
              ],
              "note": null
            },
            {
              "num": 4,
              "text": "您的舌象（如果有观察过）：",
              "multi": false,
              "options": [
                {
                  "letter": "A",
                  "text": "舌红，苔黄/少/干"
                },
                {
                  "letter": "B",
                  "text": "舌淡/淡胖，苔白/润/水滑"
                },
                {
                  "letter": "C",
                  "text": "不知道/没观察过"
                }
              ],
              "note": "➤ 自评不准没关系，医生会复看"
            }
          ]
        },
        {
          "title": "表里定性（病位深浅）",
          "color": "#666666",
          "questions": [
            {
              "num": 5,
              "text": "您这次不舒服，是从\"着凉/受风/感冒\"开始的吗？",
              "multi": false,
              "options": [
                {
                  "letter": "A",
                  "text": "是（先有外感症状）"
                },
                {
                  "letter": "B",
                  "text": "否（没有明显外感诱因）"
                },
                {
                  "letter": "C",
                  "text": "不确定"
                }
              ],
              "note": null
            },
            {
              "num": 6,
              "text": "您有没有以下\"表证\"的表现？",
              "multi": true,
              "options": [
                {
                  "letter": "A",
                  "text": "发热/怕冷/身痛/头痛/鼻塞流涕"
                },
                {
                  "letter": "B",
                  "text": "无上述表现"
                },
                {
                  "letter": "C",
                  "text": "有但不明显"
                }
              ],
              "note": "➤ 选A→表证为主；选B+C→里证为主"
            },
            {
              "num": 7,
              "text": "不舒服主要集中在\"体表/四肢/头面部\"，还是\"胸腹/内脏\"？",
              "multi": false,
              "options": [
                {
                  "letter": "A",
                  "text": "体表/四肢/头面为主"
                },
                {
                  "letter": "B",
                  "text": "胸腹/内脏为主"
                },
                {
                  "letter": "C",
                  "text": "全身都有"
                }
              ],
              "note": null
            },
            {
              "num": 8,
              "text": "您怕冷还是怕热？",
              "multi": false,
              "options": [
                {
                  "letter": "A",
                  "text": "非常怕冷，喜暖喜热"
                },
                {
                  "letter": "B",
                  "text": "怕热，爱出汗/喜凉"
                },
                {
                  "letter": "C",
                  "text": "无明显怕冷怕热"
                }
              ],
              "note": "➤ 这是最重要的一个问题"
            }
          ]
        },
        {
          "title": "寒热定性",
          "color": "#444444",
          "questions": [
            {
              "num": 9,
              "text": "您手脚的温度：",
              "multi": false,
              "options": [
                {
                  "letter": "A",
                  "text": "手脚冰凉，冬天更严重"
                },
                {
                  "letter": "B",
                  "text": "手脚心热/燥，夜里更重"
                },
                {
                  "letter": "C",
                  "text": "基本正常"
                }
              ],
              "note": null
            },
            {
              "num": 10,
              "text": "您喝水的偏好：",
              "multi": false,
              "options": [
                {
                  "letter": "A",
                  "text": "喜欢喝热的/温水"
                },
                {
                  "letter": "B",
                  "text": "喜欢喝凉水/冰水"
                },
                {
                  "letter": "C",
                  "text": "喝什么都行"
                }
              ],
              "note": null
            },
            {
              "num": 11,
              "text": "您的大便：",
              "multi": false,
              "options": [
                {
                  "letter": "A",
                  "text": "稀溏/不成形/五更泻"
                },
                {
                  "letter": "B",
                  "text": "干结/臭/黏马桶"
                },
                {
                  "letter": "C",
                  "text": "基本正常（成形）"
                }
              ],
              "note": null
            },
            {
              "num": 12,
              "text": "您的痰/涕（如果有）：",
              "multi": false,
              "options": [
                {
                  "letter": "A",
                  "text": "清稀/白/透明/泡沫状"
                },
                {
                  "letter": "B",
                  "text": "黄稠/脓性/臭"
                },
                {
                  "letter": "C",
                  "text": "无分泌物/不明显"
                }
              ],
              "note": null
            }
          ]
        },
        {
          "title": "虚实定性（邪正盛衰）",
          "color": "#888888",
          "questions": [
            {
              "num": 13,
              "text": "您这次生病，整体是突然发作，还是慢慢加重？",
              "multi": false,
              "options": [
                {
                  "letter": "A",
                  "text": "突然发作（吹风/受凉/生气后）"
                },
                {
                  "letter": "B",
                  "text": "慢慢加重/长期慢性"
                },
                {
                  "letter": "C",
                  "text": "说不清"
                }
              ],
              "note": "➤ 突发→实证倾向；渐重→虚证倾向"
            },
            {
              "num": 14,
              "text": "按一下不舒服的地方，疼痛会舒服还是更痛？",
              "multi": false,
              "options": [
                {
                  "letter": "A",
                  "text": "按揉后舒服/减轻（喜按）"
                },
                {
                  "letter": "B",
                  "text": "按揉后更痛（拒按）"
                },
                {
                  "letter": "C",
                  "text": "按不按都不变"
                }
              ],
              "note": null
            },
            {
              "num": 15,
              "text": "您的声音/整体状态：",
              "multi": false,
              "options": [
                {
                  "letter": "A",
                  "text": "声音洪亮/有力/面色润泽"
                },
                {
                  "letter": "B",
                  "text": "声音低弱/无力/面色暗淡"
                },
                {
                  "letter": "C",
                  "text": "基本正常"
                }
              ],
              "note": null
            },
            {
              "num": 16,
              "text": "病程：",
              "multi": false,
              "options": [
                {
                  "letter": "A",
                  "text": "刚发病不久（急性的）"
                },
                {
                  "letter": "B",
                  "text": "很久了/反复发作（慢性的）"
                },
                {
                  "letter": "C",
                  "text": "说不清"
                }
              ],
              "note": null
            }
          ]
        }
      ]
    },
    {
      "id": "卷二",
      "title": "外感·呼吸系统",
      "subtitle": "感冒、发烧、咳嗽，鼻塞、咽痛、喘息",
      "description": "",
      "required": false,
      "color": "#2E7D32",
      "sections": [
        {
          "title": "发热情况",
          "color": "#2E7D32",
          "questions": [
            {
              "num": 1,
              "text": "有没有发烧？",
              "multi": false,
              "options": [
                {
                  "letter": "A",
                  "text": "有（最高约____℃）"
                },
                {
                  "letter": "B",
                  "text": "没有"
                },
                {
                  "letter": "C",
                  "text": "不确定"
                }
              ],
              "note": null
            },
            {
              "num": 2,
              "text": "发烧时间规律：",
              "multi": false,
              "options": [
                {
                  "letter": "A",
                  "text": "白天重"
                },
                {
                  "letter": "B",
                  "text": "下午/傍晚重"
                },
                {
                  "letter": "C",
                  "text": "夜里重"
                },
                {
                  "letter": "D",
                  "text": "整天都烧"
                },
                {
                  "letter": "E",
                  "text": "不发烧"
                }
              ],
              "note": null
            },
            {
              "num": 3,
              "text": "发烧时怕冷还是怕热？",
              "multi": false,
              "options": [
                {
                  "letter": "A",
                  "text": "盖被子还冷（恶寒）"
                },
                {
                  "letter": "B",
                  "text": "不盖被子还热"
                },
                {
                  "letter": "C",
                  "text": "不怕冷也不怕热"
                }
              ],
              "note": null
            }
          ]
        },
        {
          "title": "头痛",
          "color": "#666666",
          "questions": [
            {
              "num": 4,
              "text": "出汗情况：",
              "multi": false,
              "options": [
                {
                  "letter": "A",
                  "text": "无汗（皮肤干燥）"
                },
                {
                  "letter": "B",
                  "text": "有汗（汗出热退）"
                },
                {
                  "letter": "C",
                  "text": "汗出不畅/粘腻"
                },
                {
                  "letter": "D",
                  "text": "夜间盗汗"
                },
                {
                  "letter": "E",
                  "text": "自汗（动则汗出）"
                }
              ],
              "note": null
            },
            {
              "num": 5,
              "text": "头痛部位：",
              "multi": false,
              "options": [
                {
                  "letter": "A",
                  "text": "前额"
                },
                {
                  "letter": "B",
                  "text": "两侧太阳穴"
                },
                {
                  "letter": "C",
                  "text": "头顶"
                },
                {
                  "letter": "D",
                  "text": "后脑勺"
                },
                {
                  "letter": "E",
                  "text": "全头"
                },
                {
                  "letter": "F",
                  "text": "不固定"
                }
              ],
              "note": null
            },
            {
              "num": 6,
              "text": "头痛性质：",
              "multi": false,
              "options": [
                {
                  "letter": "A",
                  "text": "胀痛（头胀/头沉）"
                },
                {
                  "letter": "B",
                  "text": "刺痛（针扎样）"
                },
                {
                  "letter": "C",
                  "text": "隐痛/空痛"
                },
                {
                  "letter": "D",
                  "text": "跳痛/掣痛"
                },
                {
                  "letter": "E",
                  "text": "紧痛（像箍着）"
                },
                {
                  "letter": "F",
                  "text": "灼热痛"
                }
              ],
              "note": null
            }
          ]
        },
        {
          "title": "鼻塞/流涕",
          "color": "#444444",
          "questions": [
            {
              "num": 7,
              "text": "头痛加重因素：",
              "multi": false,
              "options": [
                {
                  "letter": "A",
                  "text": "受风/受寒加重"
                },
                {
                  "letter": "B",
                  "text": "生气/情绪激动加重"
                },
                {
                  "letter": "C",
                  "text": "劳累后加重"
                },
                {
                  "letter": "D",
                  "text": "无明显诱因"
                }
              ],
              "note": null
            },
            {
              "num": 8,
              "text": "鼻塞程度：",
              "multi": false,
              "options": [
                {
                  "letter": "A",
                  "text": "完全不通气"
                },
                {
                  "letter": "B",
                  "text": "时通时不通"
                },
                {
                  "letter": "C",
                  "text": "交替性（这边堵那边通）"
                },
                {
                  "letter": "D",
                  "text": "不明显"
                }
              ],
              "note": null
            },
            {
              "num": 9,
              "text": "鼻涕性状：",
              "multi": false,
              "options": [
                {
                  "letter": "A",
                  "text": "清稀/透明如水"
                },
                {
                  "letter": "B",
                  "text": "白粘/稠"
                },
                {
                  "letter": "C",
                  "text": "黄稠/脓性"
                },
                {
                  "letter": "D",
                  "text": "带血丝"
                },
                {
                  "letter": "E",
                  "text": "干痂/结块"
                }
              ],
              "note": null
            }
          ]
        },
        {
          "title": "咽痛/咽干",
          "color": "#888888",
          "questions": [
            {
              "num": 10,
              "text": "咽痛程度：",
              "multi": false,
              "options": [
                {
                  "letter": "A",
                  "text": "剧痛（吞咽困难）"
                },
                {
                  "letter": "B",
                  "text": "疼痛但能进食"
                },
                {
                  "letter": "C",
                  "text": "微痛/不适感"
                },
                {
                  "letter": "D",
                  "text": "无咽痛"
                }
              ],
              "note": null
            },
            {
              "num": 11,
              "text": "咽干：",
              "multi": false,
              "options": [
                {
                  "letter": "A",
                  "text": "干渴欲饮"
                },
                {
                  "letter": "B",
                  "text": "干但不渴（口干不欲饮）"
                },
                {
                  "letter": "C",
                  "text": "无明显干感"
                }
              ],
              "note": null
            }
          ]
        },
        {
          "title": "咳嗽",
          "color": "#2E7D32",
          "questions": [
            {
              "num": 12,
              "text": "咳嗽时间：",
              "multi": false,
              "options": [
                {
                  "letter": "A",
                  "text": "早起/清晨"
                },
                {
                  "letter": "B",
                  "text": "白天为主"
                },
                {
                  "letter": "C",
                  "text": "夜间/躺下加重"
                },
                {
                  "letter": "D",
                  "text": "全天都咳"
                },
                {
                  "letter": "E",
                  "text": "遇风/遇冷即咳"
                }
              ],
              "note": null
            },
            {
              "num": 13,
              "text": "咳嗽性质：",
              "multi": false,
              "options": [
                {
                  "letter": "A",
                  "text": "干咳无痰"
                },
                {
                  "letter": "B",
                  "text": "咳痰（请描述）"
                },
                {
                  "letter": "C",
                  "text": "呛咳（一阵一阵）"
                },
                {
                  "letter": "D",
                  "text": "咳声低弱"
                },
                {
                  "letter": "E",
                  "text": "咳声重浊"
                }
              ],
              "note": null
            },
            {
              "num": 14,
              "text": "痰的性状：",
              "multi": false,
              "options": [
                {
                  "letter": "A",
                  "text": "无痰"
                },
                {
                  "letter": "B",
                  "text": "清稀/白痰"
                },
                {
                  "letter": "C",
                  "text": "粘稠不易咳出"
                },
                {
                  "letter": "D",
                  "text": "黄痰/黄稠"
                },
                {
                  "letter": "E",
                  "text": "绿痰/脓痰"
                },
                {
                  "letter": "F",
                  "text": "痰中带血"
                },
                {
                  "letter": "G",
                  "text": "泡沫痰"
                }
              ],
              "note": null
            }
          ]
        },
        {
          "title": "喘息/气短",
          "color": "#666666",
          "questions": [
            {
              "num": 15,
              "text": "痰量：",
              "multi": false,
              "options": [
                {
                  "letter": "A",
                  "text": "很多（全天有痰）"
                },
                {
                  "letter": "B",
                  "text": "少量（偶有痰）"
                },
                {
                  "letter": "C",
                  "text": "偶有"
                }
              ],
              "note": null
            },
            {
              "num": 16,
              "text": "有没有咽痒（痒了才咳）？",
              "multi": false,
              "options": [
                {
                  "letter": "A",
                  "text": "是（咽痒必咳）"
                },
                {
                  "letter": "B",
                  "text": "否"
                }
              ],
              "note": null
            },
            {
              "num": 17,
              "text": "安静状态下：",
              "multi": false,
              "options": [
                {
                  "letter": "A",
                  "text": "喘/气短明显（不活动也喘）"
                },
                {
                  "letter": "B",
                  "text": "活动后喘"
                },
                {
                  "letter": "C",
                  "text": "不喘/不明显"
                }
              ],
              "note": null
            }
          ]
        },
        {
          "title": "既往呼吸病史",
          "color": "#444444",
          "questions": [
            {
              "num": 18,
              "text": "喘的时候能躺平吗？",
              "multi": false,
              "options": [
                {
                  "letter": "A",
                  "text": "能躺平"
                },
                {
                  "letter": "B",
                  "text": "躺不平（必须坐着/半卧）"
                },
                {
                  "letter": "C",
                  "text": "坐着也喘"
                }
              ],
              "note": null
            },
            {
              "num": 19,
              "text": "胸闷/胸痛：",
              "multi": false,
              "options": [
                {
                  "letter": "A",
                  "text": "憋闷（像石头压着）"
                },
                {
                  "letter": "B",
                  "text": "胀满感"
                },
                {
                  "letter": "C",
                  "text": "刺痛感（针扎）"
                },
                {
                  "letter": "D",
                  "text": "闷痛钝痛"
                },
                {
                  "letter": "E",
                  "text": "无"
                }
              ],
              "note": null
            },
            {
              "num": 20,
              "text": "有没有以下病史？",
              "multi": true,
              "options": [
                {
                  "letter": "A",
                  "text": "哮喘"
                },
                {
                  "letter": "B",
                  "text": "慢性支气管炎"
                },
                {
                  "letter": "C",
                  "text": "肺气肿/肺心病"
                },
                {
                  "letter": "D",
                  "text": "支气管扩张"
                },
                {
                  "letter": "E",
                  "text": "肺结核"
                },
                {
                  "letter": "F",
                  "text": "新冠后遗症"
                },
                {
                  "letter": "G",
                  "text": "无"
                }
              ],
              "note": null
            }
          ]
        }
      ]
    },
    {
      "id": "卷三",
      "title": "脾胃·消化系统",
      "subtitle": "胃痛、腹胀、腹泻、便秘、食欲不振、反酸、嗳气",
      "description": "",
      "required": false,
      "color": "#D32F2F",
      "sections": [
        {
          "title": "食欲与口味",
          "color": "#D32F2F",
          "questions": [
            {
              "num": 1,
              "text": "食欲：",
              "multi": false,
              "options": [
                {
                  "letter": "A",
                  "text": "食欲不振/不想吃"
                },
                {
                  "letter": "B",
                  "text": "食欲正常"
                },
                {
                  "letter": "C",
                  "text": "容易饿/总想吃东西"
                },
                {
                  "letter": "D",
                  "text": "饥不欲食（饿但不想吃）"
                }
              ],
              "note": null
            },
            {
              "num": 2,
              "text": "口味：",
              "multi": false,
              "options": [
                {
                  "letter": "A",
                  "text": "口苦"
                },
                {
                  "letter": "B",
                  "text": "口淡/没味"
                },
                {
                  "letter": "C",
                  "text": "口甜/粘腻"
                },
                {
                  "letter": "D",
                  "text": "口酸（反酸/嗳酸）"
                },
                {
                  "letter": "E",
                  "text": "口咸"
                },
                {
                  "letter": "F",
                  "text": "口粘腻"
                },
                {
                  "letter": "G",
                  "text": "无异常"
                }
              ],
              "note": null
            },
            {
              "num": 3,
              "text": "恶心/呕吐：",
              "multi": false,
              "options": [
                {
                  "letter": "A",
                  "text": "干呕（恶心但吐不出）"
                },
                {
                  "letter": "B",
                  "text": "呕吐食物/酸水"
                },
                {
                  "letter": "C",
                  "text": "呕吐清水"
                },
                {
                  "letter": "D",
                  "text": "呕吐黄绿色苦水"
                },
                {
                  "letter": "E",
                  "text": "无呕吐"
                }
              ],
              "note": null
            }
          ]
        },
        {
          "title": "胃脘痛（如果胃痛）",
          "color": "#666666",
          "questions": [
            {
              "num": 4,
              "text": "胃痛性质：",
              "multi": false,
              "options": [
                {
                  "letter": "A",
                  "text": "胀痛（胀满为主）"
                },
                {
                  "letter": "B",
                  "text": "刺痛/固定痛"
                },
                {
                  "letter": "C",
                  "text": "隐痛/空痛"
                },
                {
                  "letter": "D",
                  "text": "烧灼痛（烧心）"
                },
                {
                  "letter": "E",
                  "text": "绞痛/剧痛"
                }
              ],
              "note": null
            },
            {
              "num": 5,
              "text": "喜按 vs 拒按：",
              "multi": false,
              "options": [
                {
                  "letter": "A",
                  "text": "喜按（按着舒服）→虚证"
                },
                {
                  "letter": "B",
                  "text": "拒按（按着更痛）→实证"
                },
                {
                  "letter": "C",
                  "text": "不明显"
                }
              ],
              "note": null
            },
            {
              "num": 6,
              "text": "胃痛与饮食关系：",
              "multi": false,
              "options": [
                {
                  "letter": "A",
                  "text": "空腹时痛，吃东西后缓解"
                },
                {
                  "letter": "B",
                  "text": "吃东西后痛"
                },
                {
                  "letter": "C",
                  "text": "生气后痛加重"
                },
                {
                  "letter": "D",
                  "text": "受凉后痛加重"
                },
                {
                  "letter": "E",
                  "text": "夜间痛醒"
                },
                {
                  "letter": "F",
                  "text": "无规律"
                }
              ],
              "note": null
            }
          ]
        },
        {
          "title": "腹痛（如果有）",
          "color": "#444444",
          "questions": [
            {
              "num": 7,
              "text": "泛酸（反酸烧心）：",
              "multi": false,
              "options": [
                {
                  "letter": "A",
                  "text": "经常泛酸烧心"
                },
                {
                  "letter": "B",
                  "text": "偶尔"
                },
                {
                  "letter": "C",
                  "text": "无"
                }
              ],
              "note": null
            },
            {
              "num": 8,
              "text": "疼痛部位：",
              "multi": false,
              "options": [
                {
                  "letter": "A",
                  "text": "上腹部（肚脐以上）"
                },
                {
                  "letter": "B",
                  "text": "下腹部（肚脐以下）"
                },
                {
                  "letter": "C",
                  "text": "小腹两侧"
                },
                {
                  "letter": "D",
                  "text": "绕脐痛"
                },
                {
                  "letter": "E",
                  "text": "整个腹部"
                },
                {
                  "letter": "F",
                  "text": "位置不固定"
                }
              ],
              "note": null
            },
            {
              "num": 9,
              "text": "喜按 vs 拒按：",
              "multi": false,
              "options": [
                {
                  "letter": "A",
                  "text": "喜按（按着舒服）"
                },
                {
                  "letter": "B",
                  "text": "拒按（按着更痛）"
                },
                {
                  "letter": "C",
                  "text": "不明显"
                }
              ],
              "note": null
            }
          ]
        },
        {
          "title": "大便（最重要）",
          "color": "#888888",
          "questions": [
            {
              "num": 10,
              "text": "大便后：",
              "multi": false,
              "options": [
                {
                  "letter": "A",
                  "text": "疼痛减轻"
                },
                {
                  "letter": "B",
                  "text": "疼痛加重"
                },
                {
                  "letter": "C",
                  "text": "无变化"
                }
              ],
              "note": null
            },
            {
              "num": 11,
              "text": "受凉/温热的影响：",
              "multi": false,
              "options": [
                {
                  "letter": "A",
                  "text": "得温痛减（敷热水袋舒服）"
                },
                {
                  "letter": "B",
                  "text": "得温痛不减"
                },
                {
                  "letter": "C",
                  "text": "无明显关系"
                }
              ],
              "note": null
            },
            {
              "num": 12,
              "text": "大便频率：",
              "multi": false,
              "options": [
                {
                  "letter": "A",
                  "text": "每天1-2次（正常）"
                },
                {
                  "letter": "B",
                  "text": "2-3天一次"
                },
                {
                  "letter": "C",
                  "text": "3天以上"
                },
                {
                  "letter": "D",
                  "text": "一天2-3次以上"
                }
              ],
              "note": null
            }
          ]
        },
        {
          "title": "小便",
          "color": "#D32F2F",
          "questions": [
            {
              "num": 13,
              "text": "大便性状（最重要，选最像的）：",
              "multi": false,
              "options": [
                {
                  "letter": "A",
                  "text": "成形正常 ✓"
                },
                {
                  "letter": "B",
                  "text": "稀溏/水样便"
                },
                {
                  "letter": "C",
                  "text": "干结/羊屎状/硬便"
                },
                {
                  "letter": "D",
                  "text": "粘马桶（冲不干净）"
                },
                {
                  "letter": "E",
                  "text": "前干后稀"
                },
                {
                  "letter": "F",
                  "text": "五更泻（凌晨3-5点）"
                },
                {
                  "letter": "G",
                  "text": "脓血便/痢疾样"
                }
              ],
              "note": "➤ 这题直接决定用承气汤还是理中汤"
            },
            {
              "num": 14,
              "text": "肛门感觉：",
              "multi": false,
              "options": [
                {
                  "letter": "A",
                  "text": "灼热/坠胀（里急后重）"
                },
                {
                  "letter": "B",
                  "text": "无感觉异常"
                }
              ],
              "note": null
            },
            {
              "num": 15,
              "text": "颜色：",
              "multi": false,
              "options": [
                {
                  "letter": "A",
                  "text": "清长/透明如水"
                },
                {
                  "letter": "B",
                  "text": "微黄"
                },
                {
                  "letter": "C",
                  "text": "黄赤/短赤"
                },
                {
                  "letter": "D",
                  "text": "浑浊/有沉淀"
                },
                {
                  "letter": "E",
                  "text": "带血（红色/茶色）"
                }
              ],
              "note": null
            }
          ]
        },
        {
          "title": "嗳气/呃逆/矢气",
          "color": "#666666",
          "questions": [
            {
              "num": 16,
              "text": "频次/量：",
              "multi": false,
              "options": [
                {
                  "letter": "A",
                  "text": "尿频/夜尿多（量多）"
                },
                {
                  "letter": "B",
                  "text": "少尿"
                },
                {
                  "letter": "C",
                  "text": "正常"
                }
              ],
              "note": null
            },
            {
              "num": 17,
              "text": "矢气（放屁）：",
              "multi": false,
              "options": [
                {
                  "letter": "A",
                  "text": "屁多/胀气"
                },
                {
                  "letter": "B",
                  "text": "屁少/无"
                },
                {
                  "letter": "C",
                  "text": "无屁但腹胀"
                }
              ],
              "note": null
            },
            {
              "num": 18,
              "text": "嗳气（饭后打饱嗝）：",
              "multi": false,
              "options": [
                {
                  "letter": "A",
                  "text": "饭后嗳气"
                },
                {
                  "letter": "B",
                  "text": "空腹嗳气"
                },
                {
                  "letter": "C",
                  "text": "嗳气频繁"
                },
                {
                  "letter": "D",
                  "text": "无"
                }
              ],
              "note": null
            }
          ]
        },
        {
          "title": "面色/眼睑/指甲",
          "color": "#444444",
          "questions": [
            {
              "num": 19,
              "text": "呃逆（打嗝）：",
              "multi": false,
              "options": [
                {
                  "letter": "A",
                  "text": "偶发"
                },
                {
                  "letter": "B",
                  "text": "连续/顽固"
                },
                {
                  "letter": "C",
                  "text": "无"
                }
              ],
              "note": null
            },
            {
              "num": 20,
              "text": "面色：",
              "multi": false,
              "options": [
                {
                  "letter": "A",
                  "text": "萎黄（黄而无光）"
                },
                {
                  "letter": "B",
                  "text": "青黄"
                },
                {
                  "letter": "C",
                  "text": "苍白"
                },
                {
                  "letter": "D",
                  "text": "黧黑（灰黑）"
                },
                {
                  "letter": "E",
                  "text": "潮红"
                },
                {
                  "letter": "F",
                  "text": "正常"
                }
              ],
              "note": null
            },
            {
              "num": 21,
              "text": "眼睑/指甲：",
              "multi": false,
              "options": [
                {
                  "letter": "A",
                  "text": "眼睑发白/苍白"
                },
                {
                  "letter": "B",
                  "text": "指甲发白/有竖纹"
                },
                {
                  "letter": "C",
                  "text": "正常"
                }
              ],
              "note": null
            }
          ]
        }
      ]
    },
    {
      "id": "卷四",
      "title": "肝胆·心脑系统",
      "subtitle": "胁痛、口苦、心慌、失眠、头晕、步态不稳",
      "description": "",
      "required": false,
      "color": "#C62828",
      "sections": [
        {
          "title": "胁痛（肋骨两侧）",
          "color": "#C62828",
          "questions": [
            {
              "num": 1,
              "text": "胁痛部位：",
              "multi": false,
              "options": [
                {
                  "letter": "A",
                  "text": "右侧肋弓下"
                },
                {
                  "letter": "B",
                  "text": "左侧肋弓下"
                },
                {
                  "letter": "C",
                  "text": "双侧"
                },
                {
                  "letter": "D",
                  "text": "胁下不定处"
                }
              ],
              "note": null
            },
            {
              "num": 2,
              "text": "胁痛性质：",
              "multi": false,
              "options": [
                {
                  "letter": "A",
                  "text": "胀痛走窜（气滞）"
                },
                {
                  "letter": "B",
                  "text": "刺痛固定（瘀血）"
                },
                {
                  "letter": "C",
                  "text": "隐痛（虚证）"
                },
                {
                  "letter": "D",
                  "text": "灼热痛（热证）"
                }
              ],
              "note": null
            },
            {
              "num": 3,
              "text": "与情绪关系：",
              "multi": false,
              "options": [
                {
                  "letter": "A",
                  "text": "生气/情绪激动后加重"
                },
                {
                  "letter": "B",
                  "text": "无关系"
                }
              ],
              "note": null
            },
            {
              "num": 4,
              "text": "与饮食关系：",
              "multi": false,
              "options": [
                {
                  "letter": "A",
                  "text": "油腻后加重"
                },
                {
                  "letter": "B",
                  "text": "无关系"
                }
              ],
              "note": null
            }
          ]
        },
        {
          "title": "口苦/黄疸",
          "color": "#666666",
          "questions": [
            {
              "num": 5,
              "text": "口苦程度：",
              "multi": false,
              "options": [
                {
                  "letter": "A",
                  "text": "晨起口苦明显"
                },
                {
                  "letter": "B",
                  "text": "白天也苦"
                },
                {
                  "letter": "C",
                  "text": "整日口苦"
                },
                {
                  "letter": "D",
                  "text": "偶尔"
                }
              ],
              "note": null
            },
            {
              "num": 6,
              "text": "黄疸（皮肤/眼睛发黄）：",
              "multi": false,
              "options": [
                {
                  "letter": "A",
                  "text": "明显发黄"
                },
                {
                  "letter": "B",
                  "text": "眼睛微黄"
                },
                {
                  "letter": "C",
                  "text": "无黄疸"
                }
              ],
              "note": null
            },
            {
              "num": 7,
              "text": "厌油腻：",
              "multi": false,
              "options": [
                {
                  "letter": "A",
                  "text": "明显厌油腻"
                },
                {
                  "letter": "B",
                  "text": "略厌油腻"
                },
                {
                  "letter": "C",
                  "text": "无"
                }
              ],
              "note": null
            },
            {
              "num": 8,
              "text": "心悸时间：",
              "multi": false,
              "options": [
                {
                  "letter": "A",
                  "text": "安静时明显"
                },
                {
                  "letter": "B",
                  "text": "活动后明显"
                },
                {
                  "letter": "C",
                  "text": "夜间为主"
                },
                {
                  "letter": "D",
                  "text": "整日不定"
                }
              ],
              "note": null
            }
          ]
        },
        {
          "title": "心慌/心悸",
          "color": "#444444",
          "questions": [
            {
              "num": 9,
              "text": "心悸性质：",
              "multi": false,
              "options": [
                {
                  "letter": "A",
                  "text": "砰砰跳（心跳快）"
                },
                {
                  "letter": "B",
                  "text": "跳跳停停（早搏）"
                },
                {
                  "letter": "C",
                  "text": "跳得很重/摇摇不安"
                }
              ],
              "note": null
            },
            {
              "num": 10,
              "text": "伴随症状：",
              "multi": true,
              "options": [
                {
                  "letter": "A",
                  "text": "胸闷"
                },
                {
                  "letter": "B",
                  "text": "气短"
                },
                {
                  "letter": "C",
                  "text": "头晕"
                },
                {
                  "letter": "D",
                  "text": "手抖"
                },
                {
                  "letter": "E",
                  "text": "无伴随"
                }
              ],
              "note": null
            },
            {
              "num": 11,
              "text": "入睡情况：",
              "multi": false,
              "options": [
                {
                  "letter": "A",
                  "text": "入睡困难（>30分钟）"
                },
                {
                  "letter": "B",
                  "text": "能入睡"
                },
                {
                  "letter": "C",
                  "text": "早醒（凌晨醒来不能再睡）"
                },
                {
                  "letter": "D",
                  "text": "整夜失眠"
                }
              ],
              "note": null
            },
            {
              "num": 12,
              "text": "睡眠质量：",
              "multi": false,
              "options": [
                {
                  "letter": "A",
                  "text": "多梦"
                },
                {
                  "letter": "B",
                  "text": "易惊醒"
                },
                {
                  "letter": "C",
                  "text": "睡不踏实"
                },
                {
                  "letter": "D",
                  "text": "正常"
                }
              ],
              "note": null
            }
          ]
        },
        {
          "title": "失眠",
          "color": "#888888",
          "questions": [
            {
              "num": 13,
              "text": "白天状态：",
              "multi": false,
              "options": [
                {
                  "letter": "A",
                  "text": "精神尚可"
                },
                {
                  "letter": "B",
                  "text": "困倦乏力/昏沉"
                },
                {
                  "letter": "C",
                  "text": "烦躁不安"
                }
              ],
              "note": null
            },
            {
              "num": 14,
              "text": "头晕性质（最关键，选最像的）：",
              "multi": false,
              "options": [
                {
                  "letter": "A",
                  "text": "天旋地转（感觉自己在转）→痰浊/肝阳"
                },
                {
                  "letter": "B",
                  "text": "头重脚轻/脚下不稳→阴虚阳亢"
                },
                {
                  "letter": "C",
                  "text": "头脑昏沉/不清→湿浊/痰湿"
                },
                {
                  "letter": "D",
                  "text": "眼前发黑/站不住→血虚/气虚/低血压"
                }
              ],
              "note": null
            },
            {
              "num": 15,
              "text": "头晕加重：",
              "multi": false,
              "options": [
                {
                  "letter": "A",
                  "text": "起床/站立时加重（起则头眩）"
                },
                {
                  "letter": "B",
                  "text": "生气后"
                },
                {
                  "letter": "C",
                  "text": "劳累后"
                },
                {
                  "letter": "D",
                  "text": "无规律"
                }
              ],
              "note": null
            }
          ]
        },
        {
          "title": "头晕/眩晕（★走路站不稳入此类）",
          "color": "#C62828",
          "questions": [
            {
              "num": 16,
              "text": "伴随症状：",
              "multi": true,
              "options": [
                {
                  "letter": "A",
                  "text": "耳鸣/耳聋"
                },
                {
                  "letter": "B",
                  "text": "恶心/呕吐"
                },
                {
                  "letter": "C",
                  "text": "面部/肢体麻木"
                },
                {
                  "letter": "D",
                  "text": "眼睛发黑"
                },
                {
                  "letter": "E",
                  "text": "无伴随"
                }
              ],
              "note": null
            },
            {
              "num": 17,
              "text": "走路是否稳？",
              "multi": false,
              "options": [
                {
                  "letter": "A",
                  "text": "很稳"
                },
                {
                  "letter": "B",
                  "text": "不稳/摇晃/踩棉花感"
                },
                {
                  "letter": "C",
                  "text": "容易跌倒"
                }
              ],
              "note": null
            },
            {
              "num": 18,
              "text": "有没有脚软/腿无力？",
              "multi": false,
              "options": [
                {
                  "letter": "A",
                  "text": "是"
                },
                {
                  "letter": "B",
                  "text": "否"
                }
              ],
              "note": null
            },
            {
              "num": 19,
              "text": "有没有手抖/脚抖？",
              "multi": false,
              "options": [
                {
                  "letter": "A",
                  "text": "是"
                },
                {
                  "letter": "B",
                  "text": "否"
                }
              ],
              "note": null
            }
          ]
        },
        {
          "title": "中风/偏瘫后遗症（如有）",
          "color": "#666666",
          "questions": [
            {
              "num": 20,
              "text": "发病情况：",
              "multi": false,
              "options": [
                {
                  "letter": "A",
                  "text": "突然发作"
                },
                {
                  "letter": "B",
                  "text": "逐渐加重"
                }
              ],
              "note": null
            },
            {
              "num": 21,
              "text": "偏瘫部位：",
              "multi": false,
              "options": [
                {
                  "letter": "A",
                  "text": "左侧"
                },
                {
                  "letter": "B",
                  "text": "右侧"
                },
                {
                  "letter": "C",
                  "text": "四肢"
                },
                {
                  "letter": "D",
                  "text": "面部"
                }
              ],
              "note": null
            },
            {
              "num": 22,
              "text": "程度：",
              "multi": false,
              "options": [
                {
                  "letter": "A",
                  "text": "完全不能动"
                },
                {
                  "letter": "B",
                  "text": "能动但无力"
                },
                {
                  "letter": "C",
                  "text": "行动不便但能走"
                }
              ],
              "note": null
            },
            {
              "num": 23,
              "text": "有没有失语/吞咽困难？",
              "multi": false,
              "options": [
                {
                  "letter": "A",
                  "text": "有"
                },
                {
                  "letter": "B",
                  "text": "无"
                }
              ],
              "note": null
            }
          ]
        }
      ]
    },
    {
      "id": "卷五",
      "title": "肾膀·泌尿系统",
      "subtitle": "腰痛、尿频、浮肿、夜尿、耳鸣",
      "description": "",
      "required": false,
      "color": "#1565C0",
      "sections": [
        {
          "title": "腰痛",
          "color": "#1565C0",
          "questions": [
            {
              "num": 1,
              "text": "腰痛性质：",
              "multi": false,
              "options": [
                {
                  "letter": "A",
                  "text": "酸痛（肾虚型）"
                },
                {
                  "letter": "B",
                  "text": "胀痛（气滞型）"
                },
                {
                  "letter": "C",
                  "text": "刺痛固定（瘀血型）"
                },
                {
                  "letter": "D",
                  "text": "冷痛（寒湿型）"
                },
                {
                  "letter": "E",
                  "text": "困重痛（湿重型）"
                }
              ],
              "note": null
            },
            {
              "num": 2,
              "text": "喜按 vs 拒按：",
              "multi": false,
              "options": [
                {
                  "letter": "A",
                  "text": "喜按（按着舒服）→虚证"
                },
                {
                  "letter": "B",
                  "text": "拒按（按着更痛）→实证"
                },
                {
                  "letter": "C",
                  "text": "不明显"
                }
              ],
              "note": null
            },
            {
              "num": 3,
              "text": "腰痛时间：",
              "multi": false,
              "options": [
                {
                  "letter": "A",
                  "text": "晨起明显"
                },
                {
                  "letter": "B",
                  "text": "劳累后加重"
                },
                {
                  "letter": "C",
                  "text": "受凉加重"
                },
                {
                  "letter": "D",
                  "text": "夜间加重"
                },
                {
                  "letter": "E",
                  "text": "无规律"
                }
              ],
              "note": null
            }
          ]
        },
        {
          "title": "浮肿",
          "color": "#666666",
          "questions": [
            {
              "num": 4,
              "text": "有没有向腿/臀部放射？",
              "multi": false,
              "options": [
                {
                  "letter": "A",
                  "text": "向腿部放射"
                },
                {
                  "letter": "B",
                  "text": "向臀部放射"
                },
                {
                  "letter": "C",
                  "text": "无放射"
                }
              ],
              "note": null
            },
            {
              "num": 5,
              "text": "浮肿部位：",
              "multi": false,
              "options": [
                {
                  "letter": "A",
                  "text": "眼睑/面部为主"
                },
                {
                  "letter": "B",
                  "text": "下肢/脚踝为主"
                },
                {
                  "letter": "C",
                  "text": "全身浮肿"
                },
                {
                  "letter": "D",
                  "text": "腹部胀大（腹水）"
                },
                {
                  "letter": "E",
                  "text": "无浮肿"
                }
              ],
              "note": null
            },
            {
              "num": 6,
              "text": "按压后：",
              "multi": false,
              "options": [
                {
                  "letter": "A",
                  "text": "按之凹陷不起（阴证/阳虚）"
                },
                {
                  "letter": "B",
                  "text": "按之即起（阳证/气肿）"
                },
                {
                  "letter": "C",
                  "text": "不明显"
                }
              ],
              "note": null
            }
          ]
        },
        {
          "title": "小便",
          "color": "#444444",
          "questions": [
            {
              "num": 7,
              "text": "浮肿时间规律：",
              "multi": false,
              "options": [
                {
                  "letter": "A",
                  "text": "下午重"
                },
                {
                  "letter": "B",
                  "text": "晨起重"
                },
                {
                  "letter": "C",
                  "text": "无变化"
                }
              ],
              "note": null
            },
            {
              "num": 8,
              "text": "颜色：",
              "multi": false,
              "options": [
                {
                  "letter": "A",
                  "text": "清长/透明如水"
                },
                {
                  "letter": "B",
                  "text": "微黄"
                },
                {
                  "letter": "C",
                  "text": "黄赤/短赤"
                },
                {
                  "letter": "D",
                  "text": "浑浊/有沉淀"
                },
                {
                  "letter": "E",
                  "text": "带血（红色/茶色）"
                }
              ],
              "note": null
            },
            {
              "num": 9,
              "text": "频次/量：",
              "multi": false,
              "options": [
                {
                  "letter": "A",
                  "text": "尿频/夜尿多（量多）"
                },
                {
                  "letter": "B",
                  "text": "少尿"
                },
                {
                  "letter": "C",
                  "text": "正常"
                }
              ],
              "note": null
            }
          ]
        },
        {
          "title": "夜尿",
          "color": "#888888",
          "questions": [
            {
              "num": 10,
              "text": "尿痛/涩/灼热：",
              "multi": false,
              "options": [
                {
                  "letter": "A",
                  "text": "有"
                },
                {
                  "letter": "B",
                  "text": "无"
                }
              ],
              "note": null
            },
            {
              "num": 11,
              "text": "泡沫：",
              "multi": false,
              "options": [
                {
                  "letter": "A",
                  "text": "泡沫多（可能有蛋白）"
                },
                {
                  "letter": "B",
                  "text": "正常"
                }
              ],
              "note": null
            },
            {
              "num": 12,
              "text": "夜尿次数：",
              "multi": false,
              "options": [
                {
                  "letter": "A",
                  "text": "0-1次（正常）"
                },
                {
                  "letter": "B",
                  "text": "2-3次"
                },
                {
                  "letter": "C",
                  "text": "4次以上/整夜难眠"
                }
              ],
              "note": null
            }
          ]
        },
        {
          "title": "耳鸣/耳聋",
          "color": "#1565C0",
          "questions": [
            {
              "num": 13,
              "text": "夜尿量：",
              "multi": false,
              "options": [
                {
                  "letter": "A",
                  "text": "量多（清长）"
                },
                {
                  "letter": "B",
                  "text": "量少"
                }
              ],
              "note": null
            },
            {
              "num": 14,
              "text": "耳鸣性质：",
              "multi": false,
              "options": [
                {
                  "letter": "A",
                  "text": "蝉鸣（高频/虚证）"
                },
                {
                  "letter": "B",
                  "text": "机器轰鸣（低频/实证）"
                },
                {
                  "letter": "C",
                  "text": "无"
                }
              ],
              "note": null
            },
            {
              "num": 15,
              "text": "耳鸣加重：",
              "multi": false,
              "options": [
                {
                  "letter": "A",
                  "text": "疲劳后"
                },
                {
                  "letter": "B",
                  "text": "夜间安静时"
                },
                {
                  "letter": "C",
                  "text": "无规律"
                }
              ],
              "note": null
            }
          ]
        }
      ]
    },
    {
      "id": "卷六",
      "title": "妇科专卷",
      "subtitle": "月经不调、痛经，白带、备孕、产后、更年期",
      "description": "",
      "required": false,
      "color": "#AD1457",
      "sections": [
        {
          "title": "月经",
          "color": "#AD1457",
          "questions": [
            {
              "num": 1,
              "text": "月经周期：",
              "multi": false,
              "options": [
                {
                  "letter": "A",
                  "text": "正常（28-30天）"
                },
                {
                  "letter": "B",
                  "text": "提前（<25天）"
                },
                {
                  "letter": "C",
                  "text": "推后（>35天）"
                },
                {
                  "letter": "D",
                  "text": "闭经（不来）"
                },
                {
                  "letter": "E",
                  "text": "不规律"
                }
              ],
              "note": null
            },
            {
              "num": 2,
              "text": "经期：",
              "multi": false,
              "options": [
                {
                  "letter": "A",
                  "text": "正常3-7天"
                },
                {
                  "letter": "B",
                  "text": "过长（>7天淋漓不尽）"
                },
                {
                  "letter": "C",
                  "text": "过短（<2天）"
                }
              ],
              "note": null
            },
            {
              "num": 3,
              "text": "经量：",
              "multi": false,
              "options": [
                {
                  "letter": "A",
                  "text": "正常"
                },
                {
                  "letter": "B",
                  "text": "量多（血崩/经量过大）"
                },
                {
                  "letter": "C",
                  "text": "量少（点滴即止）"
                }
              ],
              "note": null
            },
            {
              "num": 4,
              "text": "经色/质地：",
              "multi": false,
              "options": [
                {
                  "letter": "A",
                  "text": "色暗/有血块→血瘀"
                },
                {
                  "letter": "B",
                  "text": "色淡/质稀→血虚"
                },
                {
                  "letter": "C",
                  "text": "色鲜红/粘稠→血热"
                },
                {
                  "letter": "D",
                  "text": "色暗红/清稀→虚寒"
                },
                {
                  "letter": "E",
                  "text": "正常"
                }
              ],
              "note": null
            }
          ]
        },
        {
          "title": "带下（白带）",
          "color": "#666666",
          "questions": [
            {
              "num": 5,
              "text": "痛经：",
              "multi": false,
              "options": [
                {
                  "letter": "A",
                  "text": "无"
                },
                {
                  "letter": "B",
                  "text": "经前痛（胀痛为主-气滞）"
                },
                {
                  "letter": "C",
                  "text": "经期痛（刺痛-血瘀；隐痛-虚证）"
                },
                {
                  "letter": "D",
                  "text": "经后痛（空痛-虚证）"
                }
              ],
              "note": null
            },
            {
              "num": 6,
              "text": "颜色/性状：",
              "multi": false,
              "options": [
                {
                  "letter": "A",
                  "text": "清稀/透明（寒湿）"
                },
                {
                  "letter": "B",
                  "text": "黄稠/脓性（湿热）"
                },
                {
                  "letter": "C",
                  "text": "豆腐渣样（霉菌）"
                },
                {
                  "letter": "D",
                  "text": "泡沫样（滴虫）"
                },
                {
                  "letter": "E",
                  "text": "带血（需警惕）"
                },
                {
                  "letter": "F",
                  "text": "无带下"
                }
              ],
              "note": null
            },
            {
              "num": 7,
              "text": "气味：",
              "multi": false,
              "options": [
                {
                  "letter": "A",
                  "text": "无味"
                },
                {
                  "letter": "B",
                  "text": "腥臭"
                },
                {
                  "letter": "C",
                  "text": "腐臭"
                }
              ],
              "note": null
            }
          ]
        },
        {
          "title": "妊娠/产后/更年期",
          "color": "#444444",
          "questions": [
            {
              "num": 8,
              "text": "伴随：",
              "multi": false,
              "options": [
                {
                  "letter": "A",
                  "text": "外阴瘙痒"
                },
                {
                  "letter": "B",
                  "text": "外阴肿痛"
                },
                {
                  "letter": "C",
                  "text": "无"
                }
              ],
              "note": null
            },
            {
              "num": 9,
              "text": "目前状态：",
              "multi": false,
              "options": [
                {
                  "letter": "A",
                  "text": "备孕中"
                },
                {
                  "letter": "B",
                  "text": "已怀孕（孕___周）"
                },
                {
                  "letter": "C",
                  "text": "产后（顺产/剖宫产？多久了？）"
                },
                {
                  "letter": "D",
                  "text": "流产史（自然/人工？）"
                },
                {
                  "letter": "E",
                  "text": "更年期/已绝经"
                }
              ],
              "note": null
            },
            {
              "num": 10,
              "text": "产后问题（如有，可多选）：",
              "multi": true,
              "options": [
                {
                  "letter": "A",
                  "text": "恶露不绝"
                },
                {
                  "letter": "B",
                  "text": "产后风（关节痛/畏寒）"
                },
                {
                  "letter": "C",
                  "text": "产后缺乳"
                },
                {
                  "letter": "D",
                  "text": "产后便秘"
                },
                {
                  "letter": "E",
                  "text": "不适用"
                }
              ],
              "note": null
            }
          ]
        },
        {
          "title": "乳房/甲状腺",
          "color": "#888888",
          "questions": [
            {
              "num": 11,
              "text": "更年期症状：",
              "multi": true,
              "options": [
                {
                  "letter": "A",
                  "text": "潮热/盗汗"
                },
                {
                  "letter": "B",
                  "text": "心烦/失眠"
                },
                {
                  "letter": "C",
                  "text": "月经紊乱"
                },
                {
                  "letter": "D",
                  "text": "情绪异常"
                },
                {
                  "letter": "E",
                  "text": "不适用"
                }
              ],
              "note": null
            },
            {
              "num": 12,
              "text": "乳房有无肿块？",
              "multi": false,
              "options": [
                {
                  "letter": "A",
                  "text": "有"
                },
                {
                  "letter": "B",
                  "text": "无"
                },
                {
                  "letter": "C",
                  "text": "不确定"
                }
              ],
              "note": null
            },
            {
              "num": 13,
              "text": "月经前乳房胀痛加重？",
              "multi": false,
              "options": [
                {
                  "letter": "A",
                  "text": "是"
                },
                {
                  "letter": "B",
                  "text": "否"
                },
                {
                  "letter": "C",
                  "text": "不适用"
                }
              ],
              "note": null
            },
            {
              "num": 14,
              "text": "甲状腺有无肿大/结节？",
              "multi": false,
              "options": [
                {
                  "letter": "A",
                  "text": "有"
                },
                {
                  "letter": "B",
                  "text": "无"
                },
                {
                  "letter": "C",
                  "text": "不确定"
                }
              ],
              "note": null
            }
          ]
        }
      ]
    },
    {
      "id": "卷八",
      "title": "皮肤·外科·五官",
      "subtitle": "皮疹、瘙痒、疮疡、口腔溃疡、咽干、眼涩、耳鸣",
      "description": "",
      "required": false,
      "color": "#6A1B9A",
      "sections": [
        {
          "title": "皮肤类",
          "color": "#6A1B9A",
          "questions": [
            {
              "num": 1,
              "text": "部位：",
              "multi": false,
              "options": [
                {
                  "letter": "A",
                  "text": "面部"
                },
                {
                  "letter": "B",
                  "text": "躯干"
                },
                {
                  "letter": "C",
                  "text": "四肢"
                },
                {
                  "letter": "D",
                  "text": "全身泛发"
                },
                {
                  "letter": "E",
                  "text": "局部（描述：___________）"
                }
              ],
              "note": null
            },
            {
              "num": 2,
              "text": "形态（选最像的）：",
              "multi": false,
              "options": [
                {
                  "letter": "A",
                  "text": "丘疹（小红点/疙瘩突出皮肤）"
                },
                {
                  "letter": "B",
                  "text": "斑片（平的红斑/白斑，不突出）"
                },
                {
                  "letter": "C",
                  "text": "水疱/脓疱（有液体/有脓）"
                },
                {
                  "letter": "D",
                  "text": "风团（荨麻疹样，时起时消）"
                },
                {
                  "letter": "E",
                  "text": "渗出/糜烂（流水/结黄痂）"
                },
                {
                  "letter": "F",
                  "text": "干燥/脱屑（皮肤干/掉皮）"
                },
                {
                  "letter": "G",
                  "text": "苔藓样变（皮肤变厚变硬）"
                }
              ],
              "note": null
            }
          ]
        },
        {
          "title": "（一）皮疹描述",
          "color": "#666666",
          "questions": [
            {
              "num": 3,
              "text": "颜色：",
              "multi": false,
              "options": [
                {
                  "letter": "A",
                  "text": "红/鲜红"
                },
                {
                  "letter": "B",
                  "text": "暗红/紫暗"
                },
                {
                  "letter": "C",
                  "text": "苍白/淡红"
                },
                {
                  "letter": "D",
                  "text": "黄/暗黄"
                }
              ],
              "note": null
            },
            {
              "num": 4,
              "text": "程度：",
              "multi": false,
              "options": [
                {
                  "letter": "A",
                  "text": "剧烈/难以忍受"
                },
                {
                  "letter": "B",
                  "text": "中等"
                },
                {
                  "letter": "C",
                  "text": "轻微"
                }
              ],
              "note": null
            }
          ]
        },
        {
          "title": "（二）瘙痒",
          "color": "#444444",
          "questions": [
            {
              "num": 5,
              "text": "时间：",
              "multi": false,
              "options": [
                {
                  "letter": "A",
                  "text": "夜间重（影响睡眠）"
                },
                {
                  "letter": "B",
                  "text": "白天重"
                },
                {
                  "letter": "C",
                  "text": "无规律"
                }
              ],
              "note": null
            },
            {
              "num": 6,
              "text": "加重因素：",
              "multi": false,
              "options": [
                {
                  "letter": "A",
                  "text": "遇热加重（热水澡后更痒）"
                },
                {
                  "letter": "B",
                  "text": "遇冷减轻"
                },
                {
                  "letter": "C",
                  "text": "无关系"
                }
              ],
              "note": null
            },
            {
              "num": 7,
              "text": "反复发作吗？",
              "multi": false,
              "options": [
                {
                  "letter": "A",
                  "text": "经常反复"
                },
                {
                  "letter": "B",
                  "text": "这次首次"
                },
                {
                  "letter": "C",
                  "text": "季节性"
                }
              ],
              "note": null
            }
          ]
        },
        {
          "title": "外科/疮疡类",
          "color": "#888888",
          "questions": [
            {
              "num": 9,
              "text": "形态：",
              "multi": false,
              "options": [
                {
                  "letter": "A",
                  "text": "红肿热痛（阳证-热毒）"
                },
                {
                  "letter": "B",
                  "text": "漫肿无头/皮色不变（阴证-寒痰）"
                },
                {
                  "letter": "C",
                  "text": "紫暗/发黑"
                }
              ],
              "note": null
            },
            {
              "num": 10,
              "text": "疼痛程度：",
              "multi": false,
              "options": [
                {
                  "letter": "A",
                  "text": "剧痛不能触"
                },
                {
                  "letter": "B",
                  "text": "胀痛"
                },
                {
                  "letter": "C",
                  "text": "隐痛"
                },
                {
                  "letter": "D",
                  "text": "不痛"
                }
              ],
              "note": null
            }
          ]
        },
        {
          "title": "痔疮（如有）",
          "color": "#6A1B9A",
          "questions": [
            {
              "num": 11,
              "text": "有没有化脓：",
              "multi": false,
              "options": [
                {
                  "letter": "A",
                  "text": "未化脓"
                },
                {
                  "letter": "B",
                  "text": "已化脓/有脓头"
                },
                {
                  "letter": "C",
                  "text": "已溃破/有脓液"
                }
              ],
              "note": null
            },
            {
              "num": 12,
              "text": "脓液：",
              "multi": false,
              "options": [
                {
                  "letter": "A",
                  "text": "黄稠（实证）"
                },
                {
                  "letter": "B",
                  "text": "清稀（虚证）"
                },
                {
                  "letter": "C",
                  "text": "脓血夹杂"
                },
                {
                  "letter": "D",
                  "text": "无脓"
                }
              ],
              "note": null
            }
          ]
        },
        {
          "title": "五官类",
          "color": "#666666",
          "questions": [
            {
              "num": 13,
              "text": "类型：",
              "multi": false,
              "options": [
                {
                  "letter": "A",
                  "text": "内痔（不痛但出血）"
                },
                {
                  "letter": "B",
                  "text": "外痔（疼痛为主）"
                },
                {
                  "letter": "C",
                  "text": "混合痔"
                },
                {
                  "letter": "D",
                  "text": "不确定"
                }
              ],
              "note": null
            },
            {
              "num": 14,
              "text": "出血：",
              "multi": false,
              "options": [
                {
                  "letter": "A",
                  "text": "鲜血（便后滴血）"
                },
                {
                  "letter": "B",
                  "text": "喷射状出血"
                },
                {
                  "letter": "C",
                  "text": "无出血"
                }
              ],
              "note": null
            }
          ]
        },
        {
          "title": "（一）口腔/舌",
          "color": "#444444",
          "questions": [
            {
              "num": 15,
              "text": "口腔溃疡：",
              "multi": false,
              "options": [
                {
                  "letter": "A",
                  "text": "有（多久了？）___________"
                },
                {
                  "letter": "B",
                  "text": "无"
                }
              ],
              "note": null
            },
            {
              "num": 16,
              "text": "溃疡位置：",
              "multi": false,
              "options": [
                {
                  "letter": "A",
                  "text": "舌尖"
                },
                {
                  "letter": "B",
                  "text": "舌边"
                },
                {
                  "letter": "C",
                  "text": "舌底"
                },
                {
                  "letter": "D",
                  "text": "口腔黏膜各处"
                },
                {
                  "letter": "E",
                  "text": "牙龈/嘴唇"
                }
              ],
              "note": null
            },
            {
              "num": 17,
              "text": "舌象（如果有观察）：",
              "multi": false,
              "options": [
                {
                  "letter": "A",
                  "text": "舌色：淡白/淡红/红/暗红/紫"
                },
                {
                  "letter": "B",
                  "text": "苔色：白/黄/灰/黑/少苔"
                },
                {
                  "letter": "C",
                  "text": "不知道"
                }
              ],
              "note": null
            }
          ]
        },
        {
          "title": "（二）眼",
          "color": "#888888",
          "questions": [
            {
              "num": 18,
              "text": "眼干涩：",
              "multi": false,
              "options": [
                {
                  "letter": "A",
                  "text": "有"
                },
                {
                  "letter": "B",
                  "text": "无"
                }
              ],
              "note": null
            },
            {
              "num": 19,
              "text": "眼屎：",
              "multi": false,
              "options": [
                {
                  "letter": "A",
                  "text": "黄稠"
                },
                {
                  "letter": "B",
                  "text": "白粘"
                },
                {
                  "letter": "C",
                  "text": "无"
                }
              ],
              "note": null
            }
          ]
        },
        {
          "title": "（三）耳",
          "color": "#6A1B9A",
          "questions": [
            {
              "num": 20,
              "text": "视物模糊：",
              "multi": false,
              "options": [
                {
                  "letter": "A",
                  "text": "有（从什么时候开始？）___________"
                },
                {
                  "letter": "B",
                  "text": "无"
                }
              ],
              "note": null
            },
            {
              "num": 21,
              "text": "耳流脓：",
              "multi": false,
              "options": [
                {
                  "letter": "A",
                  "text": "有（颜色/气味？）___________"
                },
                {
                  "letter": "B",
                  "text": "无"
                }
              ],
              "note": null
            }
          ]
        }
      ]
    },
    {
      "id": "附录",
      "title": "舌象·脉象标准化采集",
      "subtitle": "供医生参考，或患者就诊前自行填写",
      "description": "",
      "required": false,
      "color": "#5D4037",
      "sections": [
        {
          "title": "舌象·脉象标准化采集",
          "color": "#5D4037",
          "questions": [
            {
              "num": 1,
              "text": "舌色：",
              "multi": false,
              "options": [
                {
                  "letter": "A",
                  "text": "淡白"
                },
                {
                  "letter": "B",
                  "text": "淡红"
                },
                {
                  "letter": "C",
                  "text": "红"
                },
                {
                  "letter": "D",
                  "text": "暗红"
                },
                {
                  "letter": "E",
                  "text": "紫"
                },
                {
                  "letter": "F",
                  "text": "青"
                },
                {
                  "letter": "G",
                  "text": "绛（深红）"
                }
              ],
              "note": null
            },
            {
              "num": 2,
              "text": "舌形：",
              "multi": false,
              "options": [
                {
                  "letter": "A",
                  "text": "正常"
                },
                {
                  "letter": "B",
                  "text": "胖大"
                },
                {
                  "letter": "C",
                  "text": "瘦薄"
                },
                {
                  "letter": "D",
                  "text": "齿痕"
                },
                {
                  "letter": "E",
                  "text": "裂纹"
                },
                {
                  "letter": "F",
                  "text": "点刺"
                }
              ],
              "note": null
            },
            {
              "num": 3,
              "text": "苔色：",
              "multi": false,
              "options": [
                {
                  "letter": "A",
                  "text": "白"
                },
                {
                  "letter": "B",
                  "text": "黄"
                },
                {
                  "letter": "C",
                  "text": "灰"
                },
                {
                  "letter": "D",
                  "text": "黑"
                },
                {
                  "letter": "E",
                  "text": "少苔/无苔"
                }
              ],
              "note": null
            },
            {
              "num": 4,
              "text": "苔质：",
              "multi": false,
              "options": [
                {
                  "letter": "A",
                  "text": "薄"
                },
                {
                  "letter": "B",
                  "text": "厚"
                },
                {
                  "letter": "C",
                  "text": "润/水滑"
                },
                {
                  "letter": "D",
                  "text": "干燥"
                },
                {
                  "letter": "E",
                  "text": "腻"
                },
                {
                  "letter": "F",
                  "text": "腐"
                },
                {
                  "letter": "G",
                  "text": "剥脱"
                }
              ],
              "note": "H. 花剥"
            },
            {
              "num": 5,
              "text": "舌下脉络：",
              "multi": false,
              "options": [
                {
                  "letter": "A",
                  "text": "正常"
                },
                {
                  "letter": "B",
                  "text": "曲张/紫暗（说明有瘀血）"
                }
              ],
              "note": null
            }
          ]
        }
      ]
    }
  ]
};

// 暴露到全局
if (typeof window !== 'undefined') {
  window.QUESTIONS_DATA = QUESTIONS_DATA;
}
