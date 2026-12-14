const reviews = [
  {
    "id": "A001",
    "hotel": "A",
    "month": "2026-07",
    "rating": 5.0,
    "method": "全部评价",
    "text": "每次来都住他家，周围环境挺安静的，房间卫生也可以，他家的早餐还不错。性价比蛮高的哈哈哈",
    "aspects": [
      {
        "tag": "周边安静",
        "sentiment": "positive",
        "evidence": "周围环境挺安静的"
      },
      {
        "tag": "卫生",
        "sentiment": "positive",
        "evidence": "房间卫生也可以"
      },
      {
        "tag": "早餐",
        "sentiment": "positive",
        "evidence": "他家的早餐还不错"
      },
      {
        "tag": "性价比",
        "sentiment": "positive",
        "evidence": "性价比蛮高的哈哈哈"
      }
    ]
  },
  {
    "id": "A002",
    "hotel": "A",
    "month": "2026-11",
    "rating": 5.0,
    "method": "全部评价",
    "text": "1.前台服务热情，房间干净整洁，住着很舒服，推荐！\n2.位置好，交通方便，停车省心，整体性价比很高。\n3.早餐种类丰富，味道不错，环境安静，下次还选这家。",
    "aspects": [
      {
        "tag": "服务",
        "sentiment": "positive",
        "evidence": "前台服务热情"
      },
      {
        "tag": "卫生",
        "sentiment": "positive",
        "evidence": "房间干净整洁"
      },
      {
        "tag": "位置交通",
        "sentiment": "positive",
        "evidence": "位置好，交通方便，停车省心"
      },
      {
        "tag": "性价比",
        "sentiment": "positive",
        "evidence": "整体性价比很高"
      },
      {
        "tag": "早餐",
        "sentiment": "positive",
        "evidence": "早餐种类丰富，味道不错"
      },
      {
        "tag": "周边安静",
        "sentiment": "positive",
        "evidence": "环境安静"
      }
    ]
  },
  {
    "id": "A003",
    "hotel": "A",
    "month": "2026-11",
    "rating": 5.0,
    "method": "关键词：交通",
    "text": "早餐丰富，交通便利！👍",
    "aspects": [
      {
        "tag": "早餐",
        "sentiment": "positive",
        "evidence": "早餐丰富"
      },
      {
        "tag": "位置交通",
        "sentiment": "positive",
        "evidence": "交通便利"
      }
    ]
  },
  {
    "id": "A004",
    "hotel": "A",
    "month": "2026-03",
    "rating": 5.0,
    "method": "关键词：交通",
    "text": "整洁干净！交通便利！早餐丰富",
    "aspects": [
      {
        "tag": "卫生",
        "sentiment": "positive",
        "evidence": "整洁干净"
      },
      {
        "tag": "位置交通",
        "sentiment": "positive",
        "evidence": "交通便利"
      },
      {
        "tag": "早餐",
        "sentiment": "positive",
        "evidence": "早餐丰富"
      }
    ]
  },
  {
    "id": "B001",
    "hotel": "B",
    "month": "2025-12",
    "rating": 5.0,
    "method": "关键词：洗衣",
    "text": "交通便利，房间宽敞整洁，服务周到贴心，住的很安心，早餐食材新鲜，营养搭配合理，洗衣服也方便，下次还会选择这里。",
    "aspects": [
      {
        "tag": "位置交通",
        "sentiment": "positive",
        "evidence": "交通便利"
      },
      {
        "tag": "房间大小/床型",
        "sentiment": "positive",
        "evidence": "房间宽敞整洁"
      },
      {
        "tag": "卫生",
        "sentiment": "positive",
        "evidence": "房间宽敞整洁"
      },
      {
        "tag": "服务",
        "sentiment": "positive",
        "evidence": "服务周到贴心"
      },
      {
        "tag": "早餐",
        "sentiment": "positive",
        "evidence": "早餐食材新鲜，营养搭配合理"
      },
      {
        "tag": "洗衣",
        "sentiment": "positive",
        "evidence": "洗衣服也方便"
      }
    ]
  },
  {
    "id": "B002",
    "hotel": "B",
    "month": "2025-07",
    "rating": 5.0,
    "method": "关键词：洗衣",
    "text": "卫生干净，有洗衣服务，酒店环境整洁，房间布局堪称完美，优雅又不失情调，服务周到，让人无比舒心。给我营造了一种家的感觉，无论大处到小处都是那么无懈可击，价格也很合理。",
    "aspects": [
      {
        "tag": "卫生",
        "sentiment": "positive",
        "evidence": "卫生干净"
      },
      {
        "tag": "卫生",
        "sentiment": "positive",
        "evidence": "酒店环境整洁"
      },
      {
        "tag": "洗衣",
        "sentiment": "neutral",
        "evidence": "有洗衣服务"
      },
      {
        "tag": "房间大小/床型",
        "sentiment": "positive",
        "evidence": "房间布局堪称完美"
      },
      {
        "tag": "装修环境",
        "sentiment": "positive",
        "evidence": "优雅又不失情调"
      },
      {
        "tag": "服务",
        "sentiment": "positive",
        "evidence": "服务周到，让人无比舒心"
      },
      {
        "tag": "性价比",
        "sentiment": "positive",
        "evidence": "价格也很合理"
      }
    ]
  },
  {
    "id": "B003",
    "hotel": "B",
    "month": "2025-07",
    "rating": 5.0,
    "method": "关键词：洗衣",
    "text": "卫生干净有洗衣机服务",
    "aspects": [
      {
        "tag": "卫生",
        "sentiment": "positive",
        "evidence": "卫生干净"
      },
      {
        "tag": "洗衣",
        "sentiment": "neutral",
        "evidence": "有洗衣机服务"
      }
    ]
  },
  {
    "id": "B004",
    "hotel": "B",
    "month": "2025-06",
    "rating": 5.0,
    "method": "关键词：洗衣",
    "text": "前台美女小姐姐很热情，房间卫生干净，也有洗衣服务",
    "aspects": [
      {
        "tag": "服务",
        "sentiment": "positive",
        "evidence": "前台美女小姐姐很热情"
      },
      {
        "tag": "卫生",
        "sentiment": "positive",
        "evidence": "房间卫生干净"
      },
      {
        "tag": "洗衣",
        "sentiment": "neutral",
        "evidence": "也有洗衣服务"
      }
    ]
  },
  {
    "id": "B005",
    "hotel": "B",
    "month": "2026-10",
    "rating": 1.0,
    "method": "低分评价",
    "text": "酒店位置很好，离南站很近，房间很小，床更小，差评的由来：特意选的1米8的大床房，但是床只有1米5，去前台问，说就是1米8的，我们家里的床就是1米8的，能分不出来吗，两个大人带一个8个月的宝宝，根本睡不下，隔音也很差，还在房间发现一只隐翅虫，吓人",
    "aspects": [
      {
        "tag": "位置交通",
        "sentiment": "positive",
        "evidence": "酒店位置很好，离南站很近"
      },
      {
        "tag": "房间大小/床型",
        "sentiment": "negative",
        "evidence": "房间很小，床更小"
      },
      {
        "tag": "房间大小/床型",
        "sentiment": "negative",
        "evidence": "特意选的1米8的大床房，但是床只有1米5"
      },
      {
        "tag": "房间大小/床型",
        "sentiment": "negative",
        "evidence": "两个大人带一个8个月的宝宝，根本睡不下"
      },
      {
        "tag": "隔音噪音",
        "sentiment": "negative",
        "evidence": "隔音也很差"
      },
      {
        "tag": "卫生",
        "sentiment": "negative",
        "evidence": "还在房间发现一只隐翅虫，吓人"
      }
    ]
  },
  {
    "id": "B006",
    "hotel": "B",
    "month": "2026-10",
    "rating": 2.0,
    "method": "低分评价",
    "text": "房间很小，180一晚的特价房没有窗户，这个是我自己的问题，定的时候没有太注意，再就是隔音效果非常差，晚上卫生间水管一直响，一晚上没怎么睡。还有外卖也不可以送进去。总之个人不太推荐",
    "aspects": [
      {
        "tag": "房间大小/床型",
        "sentiment": "negative",
        "evidence": "房间很小"
      },
      {
        "tag": "房间大小/床型",
        "sentiment": "neutral",
        "evidence": "180一晚的特价房没有窗户，这个是我自己的问题，定的时候没有太注意"
      },
      {
        "tag": "隔音噪音",
        "sentiment": "negative",
        "evidence": "隔音效果非常差，晚上卫生间水管一直响，一晚上没怎么睡"
      },
      {
        "tag": "服务",
        "sentiment": "negative",
        "evidence": "还有外卖也不可以送进去"
      }
    ]
  },
  {
    "id": "C001",
    "hotel": "C",
    "month": "2026-08",
    "rating": 5.0,
    "method": "全部评价",
    "text": "定了一个暗窗的房间，两个人住完全够的。房间卫生干净，环境还不错，装修风格简约大气。卫生间的淋浴水也不小。空调也很给力。性价比挺高的",
    "aspects": [
      {
        "tag": "房间大小/床型",
        "sentiment": "positive",
        "evidence": "两个人住完全够的"
      },
      {
        "tag": "卫生",
        "sentiment": "positive",
        "evidence": "房间卫生干净"
      },
      {
        "tag": "装修环境",
        "sentiment": "positive",
        "evidence": "环境还不错，装修风格简约大气"
      },
      {
        "tag": "其他设施",
        "sentiment": "positive",
        "evidence": "卫生间的淋浴水也不小"
      },
      {
        "tag": "其他设施",
        "sentiment": "positive",
        "evidence": "空调也很给力"
      },
      {
        "tag": "性价比",
        "sentiment": "positive",
        "evidence": "性价比挺高的"
      }
    ]
  },
  {
    "id": "C002",
    "hotel": "C",
    "month": "未知",
    "rating": 5.0,
    "method": "全部评价",
    "text": "格林豪泰（白马三期隔壁这家）开十多年了，老牌酒店，位置真的很绝，离火车站很近，出行超方便。就在服装批发市场边上，周边吃的、买东西都齐全，配套便捷。环境属于中等简约，没有花里胡哨的装修，但干净舒服，性价比很高。不管是来拿货的客商、短途中转，还是普通出行都合适，人群适配广，来白马这边办事落脚选这里很省心。",
    "aspects": [
      {
        "tag": "位置交通",
        "sentiment": "positive",
        "evidence": "位置真的很绝，离火车站很近，出行超方便"
      },
      {
        "tag": "周边生活配套",
        "sentiment": "positive",
        "evidence": "周边吃的、买东西都齐全，配套便捷"
      },
      {
        "tag": "装修环境",
        "sentiment": "neutral",
        "evidence": "环境属于中等简约，没有花里胡哨的装修"
      },
      {
        "tag": "卫生",
        "sentiment": "positive",
        "evidence": "但干净舒服"
      },
      {
        "tag": "性价比",
        "sentiment": "positive",
        "evidence": "性价比很高"
      }
    ]
  },
  {
    "id": "C003",
    "hotel": "C",
    "month": "2026-11",
    "rating": 5.0,
    "method": "全部评价·最新",
    "text": "房间卫生非常可以 环境也特别好 前台服务也很好",
    "aspects": [
      {
        "tag": "卫生",
        "sentiment": "positive",
        "evidence": "房间卫生非常可以"
      },
      {
        "tag": "装修环境",
        "sentiment": "positive",
        "evidence": "环境也特别好"
      },
      {
        "tag": "服务",
        "sentiment": "positive",
        "evidence": "前台服务也很好"
      }
    ]
  },
  {
    "id": "C004",
    "hotel": "C",
    "month": "2026-11",
    "rating": 5.0,
    "method": "全部评价·最新",
    "text": "设施齐全，打扫得很干净，下次出差还选这家！",
    "aspects": [
      {
        "tag": "其他设施",
        "sentiment": "positive",
        "evidence": "设施齐全"
      },
      {
        "tag": "卫生",
        "sentiment": "positive",
        "evidence": "打扫得很干净"
      }
    ]
  },
  {
    "id": "C005",
    "hotel": "C",
    "month": "2026-11",
    "rating": 5.0,
    "method": "全部评价",
    "text": "体验很棒，服务贴心周到，整体很满意，推荐！",
    "aspects": [
      {
        "tag": "服务",
        "sentiment": "positive",
        "evidence": "服务贴心周到"
      }
    ]
  },
  {
    "id": "C006",
    "hotel": "C",
    "month": "2026-11",
    "rating": 5.0,
    "method": "全部评价",
    "text": "态度温和有耐心，处理事情很稳妥，体验感拉满",
    "aspects": [
      {
        "tag": "服务",
        "sentiment": "positive",
        "evidence": "态度温和有耐心，处理事情很稳妥"
      }
    ]
  },
  {
    "id": "C007",
    "hotel": "C",
    "month": "2026-10",
    "rating": 1.0,
    "method": "低分评价",
    "text": "隔音极差 能听到隔壁凌晨开黑讲话 还有洗衣服 为什么凌晨十二点半能洗到凌晨两点 酒店方面知道隔音差为什么不能十二点以后禁止洗衣？ 半夜吵 洗衣服这些不怪酒店。但是明知道隔音差不作为就是酒店的问题了。",
    "aspects": [
      {
        "tag": "隔音噪音",
        "sentiment": "negative",
        "evidence": "隔音极差 能听到隔壁凌晨开黑讲话 还有洗衣服"
      },
      {
        "tag": "隔音噪音",
        "sentiment": "negative",
        "evidence": "半夜吵"
      },
      {
        "tag": "洗衣",
        "sentiment": "negative",
        "evidence": "为什么凌晨十二点半能洗到凌晨两点"
      },
      {
        "tag": "服务",
        "sentiment": "negative",
        "evidence": "酒店方面知道隔音差为什么不能十二点以后禁止洗衣？"
      }
    ]
  },
  {
    "id": "C008",
    "hotel": "C",
    "month": "2026-08",
    "rating": 1.0,
    "method": "低分评价",
    "text": "定的商务大床房，房间很小，窗台的窗户也非常小刚好是楼上的空调水往下滴，最关键进房间第一瞬间觉得卫生打扫的很不好，到处是毛发，长的，短的，卷的，直的",
    "aspects": [
      {
        "tag": "房间大小/床型",
        "sentiment": "negative",
        "evidence": "定的商务大床房，房间很小，窗台的窗户也非常小"
      },
      {
        "tag": "其他设施",
        "sentiment": "negative",
        "evidence": "刚好是楼上的空调水往下滴"
      },
      {
        "tag": "卫生",
        "sentiment": "negative",
        "evidence": "卫生打扫的很不好，到处是毛发，长的，短的，卷的，直的"
      }
    ]
  },
  {
    "id": "C009",
    "hotel": "C",
    "month": "2026-05",
    "rating": 1.0,
    "method": "低分评价",
    "text": "很差避雷 卫生简直堪忧 在美团订双床房 在前台补了36说窗户大一点 根本没大到哪去 放的茶叶茶包都是上霉的 矿泉水上面一层灰 枕头上好重的臭味 好恶心 床单上还有毛发甚至还很脏 避雷",
    "aspects": [
      {
        "tag": "卫生",
        "sentiment": "negative",
        "evidence": "卫生简直堪忧"
      },
      {
        "tag": "卫生",
        "sentiment": "negative",
        "evidence": "放的茶叶茶包都是上霉的 矿泉水上面一层灰"
      },
      {
        "tag": "卫生",
        "sentiment": "negative",
        "evidence": "枕头上好重的臭味"
      },
      {
        "tag": "卫生",
        "sentiment": "negative",
        "evidence": "床单上还有毛发甚至还很脏"
      },
      {
        "tag": "入住退房",
        "sentiment": "negative",
        "evidence": "在前台补了36说窗户大一点 根本没大到哪去"
      },
      {
        "tag": "房间大小/床型",
        "sentiment": "negative",
        "evidence": "根本没大到哪去"
      }
    ]
  },
  {
    "id": "C010",
    "hotel": "C",
    "month": "未知",
    "rating": 1.0,
    "method": "低分评价",
    "text": "这墙是一点点都不隔音 纯粹是隔出来的 不管不是楼上还是隔壁说话 听得清清楚楚 我真是从来没有住过这么不静音的酒店！！！！",
    "aspects": [
      {
        "tag": "隔音噪音",
        "sentiment": "negative",
        "evidence": "这墙是一点点都不隔音 纯粹是隔出来的 不管不是楼上还是隔壁说话 听得清清楚楚 我真是从来没有住过这么不静音的酒店！！！！"
      }
    ]
  },
  {
    "id": "C011",
    "hotel": "C",
    "month": "2025-05",
    "rating": 1.0,
    "method": "低分评价",
    "text": "这个叫宾馆吗 70年前的招待所比这个宾馆好 大家不要上当",
    "aspects": []
  },
  {
    "id": "D001",
    "hotel": "D",
    "month": "2026-09",
    "rating": 1.0,
    "method": "低分评价",
    "text": "非常糟糕的一次入住经历，电竞玩家千万不要踩坑。显示器配置很差，画面模糊发雾，色彩偏色，长时间看眼睛很累。电脑主机性能不足，打开软件就卡顿，进入游戏加载速度慢，对局里面频繁掉帧，画面一卡一卡。网络极不稳定，打游戏疯狂跳，时不时直接断连掉线，排位对局直接被坑，完全达不到电竞酒店该有的水准。屋内设施普遍老化，房间灯光昏暗，部分灯源接触不良闪烁。空调运转轰鸣声巨大，晚上吵得睡不着，调温反应迟钝，冷热都不给力。多处插座松动，插上充电器就容易断电。房门开关哐哐作响，门锁开合不顺畅。隔音基本作废，楼道行人说话、隔壁房间打游戏大喊大叫、开关房门的动静全部传进屋内，晚上根本没法好好休息。，真心劝各位玩家直接绕道，不要来这里浪费钱。😓",
    "aspects": [
      {
        "tag": "电竞设备",
        "sentiment": "negative",
        "evidence": "显示器配置很差，画面模糊发雾，色彩偏色"
      },
      {
        "tag": "电竞设备",
        "sentiment": "negative",
        "evidence": "电脑主机性能不足，打开软件就卡顿，进入游戏加载速度慢，对局里面频繁掉帧"
      },
      {
        "tag": "网络质量",
        "sentiment": "negative",
        "evidence": "网络极不稳定，打游戏疯狂跳，时不时直接断连掉线"
      },
      {
        "tag": "其他设施",
        "sentiment": "negative",
        "evidence": "屋内设施普遍老化"
      },
      {
        "tag": "其他设施",
        "sentiment": "negative",
        "evidence": "房间灯光昏暗，部分灯源接触不良闪烁"
      },
      {
        "tag": "其他设施",
        "sentiment": "negative",
        "evidence": "空调运转轰鸣声巨大，晚上吵得睡不着，调温反应迟钝，冷热都不给力"
      },
      {
        "tag": "其他设施",
        "sentiment": "negative",
        "evidence": "多处插座松动，插上充电器就容易断电"
      },
      {
        "tag": "其他设施",
        "sentiment": "negative",
        "evidence": "房门开关哐哐作响，门锁开合不顺畅"
      },
      {
        "tag": "隔音噪音",
        "sentiment": "negative",
        "evidence": "隔音基本作废，楼道行人说话、隔壁房间打游戏大喊大叫、开关房门的动静全部传进屋内"
      },
      {
        "tag": "隔音噪音",
        "sentiment": "negative",
        "evidence": "空调运转轰鸣声巨大，晚上吵得睡不着"
      }
    ]
  },
  {
    "id": "D002",
    "hotel": "D",
    "month": "2026-10",
    "rating": 1.0,
    "method": "低分评价",
    "text": "这个酒店房间里有一股臭味，电脑什么游戏都玩不起来，一卡一卡的，还要我快四百，一塌糊涂这酒店。",
    "aspects": [
      {
        "tag": "卫生",
        "sentiment": "negative",
        "evidence": "房间里有一股臭味"
      },
      {
        "tag": "电竞设备",
        "sentiment": "negative",
        "evidence": "电脑什么游戏都玩不起来，一卡一卡的"
      },
      {
        "tag": "性价比",
        "sentiment": "negative",
        "evidence": "还要我快四百，一塌糊涂这酒店"
      }
    ]
  },
  {
    "id": "D003",
    "hotel": "D",
    "month": "未知",
    "rating": 0.5,
    "method": "低分评价",
    "text": "酒店一般般 服务是真差 朋友有事出去把房卡放到前台 然后叫我过去报自己名字过去取 然后到了前台人家不给你卡告诉要报住的所有人的名字 提前一天就登记住了还是同一个房间 真无语又让登记态度差的离谱 非要报完两个人的名字才给卡真无语了 美其名曰为了安全 我朋友给你卡的时候都说了报全名就行真是把难为人体现的淋漓尽致",
    "aspects": [
      {
        "tag": "服务",
        "sentiment": "negative",
        "evidence": "服务是真差"
      },
      {
        "tag": "服务",
        "sentiment": "negative",
        "evidence": "到了前台人家不给你卡告诉要报住的所有人的名字"
      },
      {
        "tag": "服务",
        "sentiment": "negative",
        "evidence": "又让登记态度差的离谱"
      },
      {
        "tag": "服务",
        "sentiment": "negative",
        "evidence": "非要报完两个人的名字才给卡真无语了"
      },
      {
        "tag": "服务",
        "sentiment": "negative",
        "evidence": "真是把难为人体现的淋漓尽致"
      }
    ]
  },
  {
    "id": "D004",
    "hotel": "D",
    "month": "2026-11",
    "rating": 5.0,
    "method": "全部评价",
    "text": "可以的",
    "aspects": []
  },
  {
    "id": "D005",
    "hotel": "D",
    "month": "2026-12",
    "rating": 5.0,
    "method": "全部评价",
    "text": "挺好",
    "aspects": []
  },
  {
    "id": "D006",
    "hotel": "D",
    "month": "2026-12",
    "rating": 5.0,
    "method": "全部评价",
    "text": "还可以住着很舒服",
    "aspects": []
  },
  {
    "id": "D007",
    "hotel": "D",
    "month": "2026-12",
    "rating": 5.0,
    "method": "全部评价",
    "text": "第一次住电竞酒店整体来说非常夯，卫生服务都可以",
    "aspects": [
      {
        "tag": "卫生",
        "sentiment": "positive",
        "evidence": "卫生服务都可以"
      },
      {
        "tag": "服务",
        "sentiment": "positive",
        "evidence": "卫生服务都可以"
      }
    ]
  },
  {
    "id": "D008",
    "hotel": "D",
    "month": "2026-11",
    "rating": 5.0,
    "method": "全部评价",
    "text": "这个酒店很好价格也实惠",
    "aspects": [
      {
        "tag": "性价比",
        "sentiment": "positive",
        "evidence": "价格也实惠"
      }
    ]
  },
  {
    "id": "D009",
    "hotel": "D",
    "month": "2026-11",
    "rating": 5.0,
    "method": "全部评价",
    "text": "非常好的酒店，直接就来过，选了半天还得他家靠谱房间很大，很舒服",
    "aspects": [
      {
        "tag": "房间大小/床型",
        "sentiment": "positive",
        "evidence": "房间很大，很舒服"
      }
    ]
  },
  {
    "id": "E001",
    "hotel": "E",
    "month": "2026-10",
    "rating": 2.0,
    "method": "低分评价",
    "text": "有点脏 房间和图片不太一样 那个沙发枕头全是黄色的那种污渍",
    "aspects": [
      {
        "tag": "卫生",
        "sentiment": "negative",
        "evidence": "有点脏"
      },
      {
        "tag": "描述与实际一致性",
        "sentiment": "negative",
        "evidence": "房间和图片不太一样"
      },
      {
        "tag": "卫生",
        "sentiment": "negative",
        "evidence": "那个沙发枕头全是黄色的那种污渍"
      }
    ]
  },
  {
    "id": "E002",
    "hotel": "E",
    "month": "2026-09",
    "rating": 1.0,
    "method": "低分评价",
    "text": "1晚+续住3晚 发票都不给 催了好几次一直拖 已经联系平台 不行就联系税务局",
    "aspects": [
      {
        "tag": "售后与开票",
        "sentiment": "negative",
        "evidence": "1晚+续住3晚 发票都不给 催了好几次一直拖 已经联系平台 不行就联系税务局"
      }
    ]
  },
  {
    "id": "E003",
    "hotel": "E",
    "month": "2026-06",
    "rating": 1.0,
    "method": "低分评价",
    "text": "脏",
    "aspects": [
      {
        "tag": "卫生",
        "sentiment": "negative",
        "evidence": "脏"
      }
    ]
  },
  {
    "id": "E004",
    "hotel": "E",
    "month": "2026-11",
    "rating": 5.0,
    "method": "全部评价",
    "text": "房间挺大的 离合肥站很近价格便宜入住方便",
    "aspects": [
      {
        "tag": "房间大小/床型",
        "sentiment": "positive",
        "evidence": "房间挺大的"
      },
      {
        "tag": "位置交通",
        "sentiment": "positive",
        "evidence": "离合肥站很近"
      },
      {
        "tag": "性价比",
        "sentiment": "positive",
        "evidence": "价格便宜"
      },
      {
        "tag": "入住退房",
        "sentiment": "positive",
        "evidence": "入住方便"
      }
    ]
  },
  {
    "id": "E005",
    "hotel": "E",
    "month": "2026-11",
    "rating": 5.0,
    "method": "全部评价",
    "text": "挺舒服的 环境不错130块钱还要什么自行车\n性价比：很高\n周边环境：附近就有吃的烧烤大排档晚上夜生活挺热闹的还有洗头店",
    "aspects": [
      {
        "tag": "性价比",
        "sentiment": "positive",
        "evidence": "130块钱还要什么自行车"
      },
      {
        "tag": "性价比",
        "sentiment": "positive",
        "evidence": "性价比：很高"
      },
      {
        "tag": "周边生活配套",
        "sentiment": "positive",
        "evidence": "附近就有吃的烧烤大排档晚上夜生活挺热闹的还有洗头店"
      }
    ]
  },
  {
    "id": "F001",
    "hotel": "F",
    "month": "2025-09",
    "rating": 5.0,
    "method": "关键词：但是",
    "text": "说实话其实想给差评的，全靠前台姐姐服务挺好的，整体服务非常满意，才给你满心，为什么想给差评，住酒店楼下装修，我们还带着宝宝，那声音真的要命了，不过客服也给我延时俩个小时退房，但是确实是前台小姐姐对我们的到来服务挺好，泡奶给我们送水，还帮我们看东西，不然肯定差评了。",
    "aspects": [
      {
        "tag": "服务",
        "sentiment": "positive",
        "evidence": "全靠前台姐姐服务挺好的，整体服务非常满意"
      },
      {
        "tag": "服务",
        "sentiment": "positive",
        "evidence": "泡奶给我们送水，还帮我们看东西"
      },
      {
        "tag": "隔音噪音",
        "sentiment": "negative",
        "evidence": "住酒店楼下装修，我们还带着宝宝，那声音真的要命了"
      },
      {
        "tag": "入住退房",
        "sentiment": "neutral",
        "evidence": "不过客服也给我延时俩个小时退房"
      }
    ]
  },
  {
    "id": "F002",
    "hotel": "F",
    "month": "2025-05",
    "rating": 4.0,
    "method": "关键词：但是",
    "text": "酒店地理位置方便 下了火车站几百米就到了 环境也好 就是没有窗 但是屋里是智能指令的 也不错 屋里拍照也好看 出片 但是卫生还需要加强巡视 墙面的污点和被单里藏的头发 虽然不影响住宿 但是一个好的环境就是需要干净整洁的 整体还是满意的性价比高",
    "aspects": [
      {
        "tag": "位置交通",
        "sentiment": "positive",
        "evidence": "酒店地理位置方便 下了火车站几百米就到了"
      },
      {
        "tag": "装修环境",
        "sentiment": "positive",
        "evidence": "环境也好"
      },
      {
        "tag": "房间大小/床型",
        "sentiment": "neutral",
        "evidence": "就是没有窗"
      },
      {
        "tag": "智能设施",
        "sentiment": "positive",
        "evidence": "屋里是智能指令的 也不错"
      },
      {
        "tag": "装修环境",
        "sentiment": "positive",
        "evidence": "屋里拍照也好看 出片"
      },
      {
        "tag": "卫生",
        "sentiment": "negative",
        "evidence": "但是卫生还需要加强巡视 墙面的污点和被单里藏的头发"
      },
      {
        "tag": "性价比",
        "sentiment": "positive",
        "evidence": "整体还是满意的性价比高"
      }
    ]
  },
  {
    "id": "F003",
    "hotel": "F",
    "month": "2024-11",
    "rating": 5.0,
    "method": "关键词：但是",
    "text": "房间很好，很干净，投影仪有VIP，全屋都是小爱同学，开窗关窗开灯关灯都可以控制。\n绿风谷很漂亮，但是临近走廊，晚上会有一些隔音不好，但是瑕不掩瑜吧，总体很值得入住。\n下次如果再来合肥会再入住的。",
    "aspects": [
      {
        "tag": "卫生",
        "sentiment": "positive",
        "evidence": "房间很好，很干净"
      },
      {
        "tag": "投影音响",
        "sentiment": "positive",
        "evidence": "投影仪有VIP"
      },
      {
        "tag": "智能设施",
        "sentiment": "positive",
        "evidence": "全屋都是小爱同学，开窗关窗开灯关灯都可以控制"
      },
      {
        "tag": "隔音噪音",
        "sentiment": "negative",
        "evidence": "临近走廊，晚上会有一些隔音不好"
      },
      {
        "tag": "性价比",
        "sentiment": "positive",
        "evidence": "总体很值得入住"
      }
    ]
  },
  {
    "id": "F004",
    "hotel": "F",
    "month": "2024-12",
    "rating": 5.0,
    "method": "关键词：但是",
    "text": "环境很好，自动入住很方便。虽然在路边，但是隔音挺好的。很智能，会继续回购。这个价位性价比是真的高。很推荐",
    "aspects": [
      {
        "tag": "装修环境",
        "sentiment": "positive",
        "evidence": "环境很好"
      },
      {
        "tag": "入住退房",
        "sentiment": "positive",
        "evidence": "自动入住很方便"
      },
      {
        "tag": "隔音噪音",
        "sentiment": "positive",
        "evidence": "虽然在路边，但是隔音挺好的"
      },
      {
        "tag": "智能设施",
        "sentiment": "positive",
        "evidence": "很智能"
      },
      {
        "tag": "性价比",
        "sentiment": "positive",
        "evidence": "这个价位性价比是真的高"
      }
    ]
  },
  {
    "id": "G001",
    "hotel": "G",
    "month": "2026-09",
    "rating": 1.0,
    "method": "低分评价",
    "text": "服务态度很好 房间也很大很敞亮，当时说好的好评给延迟到2点。然后我们又往后延到三点。不过在回家了高速上一直打电话催着要好评真的不太好。。还有入住时说延后是20一小时现在又说30，贵酒店的制度真是令人费解。。说的没有好评会扣90。那扣吧。",
    "aspects": [
      {
        "tag": "服务",
        "sentiment": "positive",
        "evidence": "服务态度很好"
      },
      {
        "tag": "房间大小/床型",
        "sentiment": "positive",
        "evidence": "房间也很大很敞亮"
      },
      {
        "tag": "入住退房",
        "sentiment": "negative",
        "evidence": "当时说好的好评给延迟到2点。然后我们又往后延到三点"
      },
      {
        "tag": "入住退房",
        "sentiment": "negative",
        "evidence": "入住时说延后是20一小时现在又说30，贵酒店的制度真是令人费解。。"
      },
      {
        "tag": "服务",
        "sentiment": "negative",
        "evidence": "在回家了高速上一直打电话催着要好评真的不太好"
      }
    ]
  },
  {
    "id": "G002",
    "hotel": "G",
    "month": "2026-10",
    "rating": 1.0,
    "method": "低分评价",
    "text": "非常差，卫生很差，卫生间没有换气有异味，整个房间都有异味，卫生间开关都是坏的。早上底下应该有棋牌室特别吵，体验感很差。",
    "aspects": [
      {
        "tag": "卫生",
        "sentiment": "negative",
        "evidence": "卫生很差"
      },
      {
        "tag": "卫生",
        "sentiment": "negative",
        "evidence": "卫生间没有换气有异味"
      },
      {
        "tag": "卫生",
        "sentiment": "negative",
        "evidence": "整个房间都有异味"
      },
      {
        "tag": "其他设施",
        "sentiment": "negative",
        "evidence": "卫生间开关都是坏的"
      },
      {
        "tag": "隔音噪音",
        "sentiment": "negative",
        "evidence": "早上底下应该有棋牌室特别吵"
      }
    ]
  },
  {
    "id": "H001",
    "hotel": "H",
    "month": "2026-10",
    "rating": 1.0,
    "method": "全部评价",
    "text": "特别差！房间无敌巨小，里面就床 行李箱都难摊开 真的 噪音很大 浴室水压很小 洗水台下水慢 洗脸水都下不去 漱口杯是纸杯 没有凉拖 没有肥皂 卫生纸也是差的要死 卫生也一言难尽 纸上有脏东西 洗漱盒里面有头发 住两天 让打扫一下房间 我放在枕头下面的耳塞 回来的时候 一只在地上 一只在被子里面 真的这200一个晚上的价格 真的狠狠避雷！！！11点就打电话让续房 到下午2点退房要交49元的费用！！！",
    "aspects": [
      {
        "tag": "房间大小/床型",
        "sentiment": "negative",
        "evidence": "房间无敌巨小，里面就床 行李箱都难摊开"
      },
      {
        "tag": "隔音噪音",
        "sentiment": "negative",
        "evidence": "噪音很大"
      },
      {
        "tag": "其他设施",
        "sentiment": "negative",
        "evidence": "浴室水压很小"
      },
      {
        "tag": "其他设施",
        "sentiment": "negative",
        "evidence": "洗水台下水慢 洗脸水都下不去"
      },
      {
        "tag": "洗浴用品",
        "sentiment": "negative",
        "evidence": "漱口杯是纸杯 没有凉拖 没有肥皂 卫生纸也是差的要死"
      },
      {
        "tag": "卫生",
        "sentiment": "negative",
        "evidence": "卫生也一言难尽 纸上有脏东西 洗漱盒里面有头发"
      },
      {
        "tag": "服务",
        "sentiment": "negative",
        "evidence": "让打扫一下房间 我放在枕头下面的耳塞 回来的时候 一只在地上 一只在被子里面"
      },
      {
        "tag": "性价比",
        "sentiment": "negative",
        "evidence": "这200一个晚上的价格 真的狠狠避雷"
      },
      {
        "tag": "入住退房",
        "sentiment": "negative",
        "evidence": "11点就打电话让续房 到下午2点退房要交49元的费用"
      }
    ]
  },
  {
    "id": "H002",
    "hotel": "H",
    "month": "未知",
    "rating": 3.0,
    "method": "全部评价",
    "text": "交通还可以，距离地铁可能走路得个10分钟，这样坐地铁去火车站也就只需要一站，位置还算可以，附近东西吃的还蛮多，觉得性价比也挺高，国庆节也没有涨价，房间是有一点小，但是还能接受，然后洗衣机太少了，只有一个洗衣机，而且不可以在手机程序上看有没有人洗完衣服",
    "aspects": [
      {
        "tag": "位置交通",
        "sentiment": "positive",
        "evidence": "交通还可以，距离地铁可能走路得个10分钟"
      },
      {
        "tag": "位置交通",
        "sentiment": "positive",
        "evidence": "这样坐地铁去火车站也就只需要一站，位置还算可以"
      },
      {
        "tag": "周边生活配套",
        "sentiment": "positive",
        "evidence": "附近东西吃的还蛮多"
      },
      {
        "tag": "性价比",
        "sentiment": "positive",
        "evidence": "觉得性价比也挺高，国庆节也没有涨价"
      },
      {
        "tag": "房间大小/床型",
        "sentiment": "negative",
        "evidence": "房间是有一点小，但是还能接受"
      },
      {
        "tag": "洗衣",
        "sentiment": "negative",
        "evidence": "洗衣机太少了，只有一个洗衣机，而且不可以在手机程序上看有没有人洗完衣服"
      }
    ]
  },
  {
    "id": "H003",
    "hotel": "H",
    "month": "2026-09",
    "rating": 1.0,
    "method": "全部评价",
    "text": "空间小 配套老旧 卫生间洗手池堵塞 下不去水 前台七哄八骗多花50块钱升级带窗户房间 进去一股烟味 这家汉庭是我住过有史以来最差的 不如几十块钱的那种",
    "aspects": [
      {
        "tag": "房间大小/床型",
        "sentiment": "negative",
        "evidence": "空间小"
      },
      {
        "tag": "其他设施",
        "sentiment": "negative",
        "evidence": "配套老旧"
      },
      {
        "tag": "其他设施",
        "sentiment": "negative",
        "evidence": "卫生间洗手池堵塞 下不去水"
      },
      {
        "tag": "服务",
        "sentiment": "negative",
        "evidence": "前台七哄八骗多花50块钱升级带窗户房间"
      },
      {
        "tag": "入住退房",
        "sentiment": "negative",
        "evidence": "前台七哄八骗多花50块钱升级带窗户房间"
      },
      {
        "tag": "卫生",
        "sentiment": "negative",
        "evidence": "进去一股烟味"
      }
    ]
  },
  {
    "id": "H004",
    "hotel": "H",
    "month": "2026-09",
    "rating": 3.0,
    "method": "全部评价",
    "text": "位置比不上更近火车站的格林豪泰，卫生很好，很整洁，房间特别小，里面的电视卡的要死，然后根本投屏不了，一投屏网络就掉",
    "aspects": [
      {
        "tag": "位置交通",
        "sentiment": "negative",
        "evidence": "位置比不上更近火车站的格林豪泰"
      },
      {
        "tag": "卫生",
        "sentiment": "positive",
        "evidence": "卫生很好，很整洁"
      },
      {
        "tag": "房间大小/床型",
        "sentiment": "negative",
        "evidence": "房间特别小"
      },
      {
        "tag": "投影音响",
        "sentiment": "negative",
        "evidence": "里面的电视卡的要死，然后根本投屏不了"
      },
      {
        "tag": "网络质量",
        "sentiment": "negative",
        "evidence": "一投屏网络就掉"
      }
    ]
  },
  {
    "id": "I001",
    "hotel": "I",
    "month": "2026-11",
    "rating": 2.0,
    "method": "全部评价",
    "text": "酒店环境整洁，但隔音很差呀宝子们\n早上六点听见隔壁在打仗吵的要死\n女的一直嗷好苏服 到底在苏服什么 我被吵醒非常布苏服 大清早就外放歌曲\n还有商家 明明app上写着俩点退房 它说不给好评就要扣我押金 我画地为牢呀岚庭",
    "aspects": [
      {
        "tag": "卫生",
        "sentiment": "positive",
        "evidence": "酒店环境整洁"
      },
      {
        "tag": "隔音噪音",
        "sentiment": "negative",
        "evidence": "隔音很差呀宝子们\n早上六点听见隔壁在打仗吵的要死\n女的一直嗷好苏服 到底在苏服什么 我被吵醒非常布苏服 大清早就外放歌曲"
      },
      {
        "tag": "入住退房",
        "sentiment": "negative",
        "evidence": "明明app上写着俩点退房 它说不给好评就要扣我押金"
      }
    ]
  },
  {
    "id": "J001",
    "hotel": "J",
    "month": "未知",
    "rating": 4.0,
    "method": "关键词：洗衣",
    "text": "在十字路口，位置好找交通方便，离地铁站0.6公里左右，去逍遥津包公园万达广场吾悦广场都近。设施有点旧，卫生不错，有无线网络有座机电话有电视有空调，特别周到的是，一楼前台旁有洗衣机，房间里空调机下面有专门的晾衣杆，每天送2瓶水，性价比高。",
    "aspects": [
      {
        "tag": "位置交通",
        "sentiment": "positive",
        "evidence": "在十字路口，位置好找交通方便，离地铁站0.6公里左右"
      },
      {
        "tag": "周边生活配套",
        "sentiment": "positive",
        "evidence": "去逍遥津包公园万达广场吾悦广场都近"
      },
      {
        "tag": "其他设施",
        "sentiment": "negative",
        "evidence": "设施有点旧"
      },
      {
        "tag": "卫生",
        "sentiment": "positive",
        "evidence": "卫生不错"
      },
      {
        "tag": "网络质量",
        "sentiment": "neutral",
        "evidence": "有无线网络"
      },
      {
        "tag": "其他设施",
        "sentiment": "neutral",
        "evidence": "有座机电话有电视有空调，特别周到的是，一楼前台旁有洗衣机，房间里空调机下面有专门的晾衣杆"
      },
      {
        "tag": "洗衣",
        "sentiment": "positive",
        "evidence": "特别周到的是，一楼前台旁有洗衣机"
      },
      {
        "tag": "服务",
        "sentiment": "positive",
        "evidence": "每天送2瓶水"
      },
      {
        "tag": "性价比",
        "sentiment": "positive",
        "evidence": "性价比高"
      }
    ]
  },
  {
    "id": "J002",
    "hotel": "J",
    "month": "2025-06",
    "rating": 5.0,
    "method": "关键词：洗衣",
    "text": "“酒店位置很方便，离地铁站很近，周边餐馆超市齐全。房间整洁无异味，床上用品干净柔软，隔音效果不错。前台办理入住高效，主动告知了免费洗衣房位置和早餐时间。淋浴热水稳定，吹风机风力够大。整体性价比高，商务出差或旅游都适合。”",
    "aspects": [
      {
        "tag": "位置交通",
        "sentiment": "positive",
        "evidence": "酒店位置很方便，离地铁站很近"
      },
      {
        "tag": "周边生活配套",
        "sentiment": "positive",
        "evidence": "周边餐馆超市齐全"
      },
      {
        "tag": "卫生",
        "sentiment": "positive",
        "evidence": "房间整洁无异味，床上用品干净柔软"
      },
      {
        "tag": "隔音噪音",
        "sentiment": "positive",
        "evidence": "隔音效果不错"
      },
      {
        "tag": "服务",
        "sentiment": "positive",
        "evidence": "前台办理入住高效，主动告知了免费洗衣房位置和早餐时间"
      },
      {
        "tag": "洗衣",
        "sentiment": "positive",
        "evidence": "主动告知了免费洗衣房位置"
      },
      {
        "tag": "早餐",
        "sentiment": "neutral",
        "evidence": "主动告知了免费洗衣房位置和早餐时间"
      },
      {
        "tag": "其他设施",
        "sentiment": "positive",
        "evidence": "淋浴热水稳定，吹风机风力够大"
      },
      {
        "tag": "性价比",
        "sentiment": "positive",
        "evidence": "整体性价比高"
      }
    ]
  },
  {
    "id": "F005",
    "hotel": "F",
    "month": "2026-11",
    "rating": 5.0,
    "method": "关键词：冰箱",
    "text": "酒店很温馨，和宣传图一比一还原！设施也很齐全，有小冰箱还备了一次性马桶垫！！以后还会再来的很推荐！",
    "aspects": [
      {
        "tag": "装修环境",
        "sentiment": "positive",
        "evidence": "酒店很温馨"
      },
      {
        "tag": "描述与实际一致性",
        "sentiment": "positive",
        "evidence": "和宣传图一比一还原！"
      },
      {
        "tag": "其他设施",
        "sentiment": "positive",
        "evidence": "设施也很齐全"
      },
      {
        "tag": "冰箱",
        "sentiment": "positive",
        "evidence": "有小冰箱"
      },
      {
        "tag": "洗浴用品",
        "sentiment": "positive",
        "evidence": "还备了一次性马桶垫"
      }
    ]
  },
  {
    "id": "F006",
    "hotel": "F",
    "month": "2026-07",
    "rating": 5.0,
    "method": "关键词：冰箱",
    "text": "房间配套超齐全，投影大屏观影舒服，智能马桶恒温超贴心，小爱同学语音操控很方便，冰箱制冷给力，入住体验满分！",
    "aspects": [
      {
        "tag": "其他设施",
        "sentiment": "positive",
        "evidence": "房间配套超齐全"
      },
      {
        "tag": "投影音响",
        "sentiment": "positive",
        "evidence": "投影大屏观影舒服"
      },
      {
        "tag": "智能设施",
        "sentiment": "positive",
        "evidence": "智能马桶恒温超贴心，小爱同学语音操控很方便"
      },
      {
        "tag": "冰箱",
        "sentiment": "positive",
        "evidence": "冰箱制冷给力"
      }
    ]
  },
  {
    "id": "F007",
    "hotel": "F",
    "month": "2025-10",
    "rating": 2.0,
    "method": "关键词：冰箱",
    "text": "靠路边的房间一夜被吵的没怎么睡，就跟睡大马路差不多，窗户隔音效果太差。电梯太low一开始走楼梯上去的。停车不方便，特别是第1次去的话，隔条马路不过酒店给报销。房间洗漱用品跟别的店相比减配了，而且冰箱里什么饮料都没有送。唯一值得欣慰的就是乳胶枕头还是一如既往的好。",
    "aspects": [
      {
        "tag": "隔音噪音",
        "sentiment": "negative",
        "evidence": "靠路边的房间一夜被吵的没怎么睡，就跟睡大马路差不多，窗户隔音效果太差。"
      },
      {
        "tag": "其他设施",
        "sentiment": "negative",
        "evidence": "电梯太low一开始走楼梯上去的。"
      },
      {
        "tag": "位置交通",
        "sentiment": "negative",
        "evidence": "停车不方便，特别是第1次去的话"
      },
      {
        "tag": "位置交通",
        "sentiment": "positive",
        "evidence": "不过酒店给报销"
      },
      {
        "tag": "洗浴用品",
        "sentiment": "negative",
        "evidence": "房间洗漱用品跟别的店相比减配了"
      },
      {
        "tag": "服务",
        "sentiment": "negative",
        "evidence": "冰箱里什么饮料都没有送"
      },
      {
        "tag": "房间大小/床型",
        "sentiment": "positive",
        "evidence": "唯一值得欣慰的就是乳胶枕头还是一如既往的好。"
      }
    ]
  },
  {
    "id": "K001",
    "hotel": "K",
    "month": "2023-05",
    "rating": 1.0,
    "method": "关键词：退房",
    "text": "我们订好了，但是到的时候比较晚，凌晨快五点办理的入住，想1点的时候退房，但是前台说不行，正常是12点退房，说是晚点退房要收费的，之前住其他酒店都是可以的，说不能也理解的，后面入进去的时候卡插上去，差不多隔一分钟就要断电重启，一会断一次，手机没电都不敢充，怕闪坏手机了。再加上太困就没有去前台反馈。结果到早上被吵醒了，一方面是酒店附近有施工的，另一方面是隔音太差，工作人员在走廊里大声聊天，本来准备去提醒一下的，有别的住客去了。总之体验很差。还有就是房间的吹风机用了一会就不能用了，哎！",
    "aspects": [
      {
        "tag": "入住退房",
        "sentiment": "negative",
        "evidence": "想1点的时候退房，但是前台说不行，正常是12点退房，说是晚点退房要收费的"
      },
      {
        "tag": "入住退房",
        "sentiment": "neutral",
        "evidence": "说不能也理解的"
      },
      {
        "tag": "其他设施",
        "sentiment": "negative",
        "evidence": "卡插上去，差不多隔一分钟就要断电重启，一会断一次"
      },
      {
        "tag": "隔音噪音",
        "sentiment": "negative",
        "evidence": "酒店附近有施工的"
      },
      {
        "tag": "隔音噪音",
        "sentiment": "negative",
        "evidence": "隔音太差，工作人员在走廊里大声聊天"
      },
      {
        "tag": "其他设施",
        "sentiment": "negative",
        "evidence": "房间的吹风机用了一会就不能用了"
      }
    ]
  },
  {
    "id": "K002",
    "hotel": "K",
    "month": "未知",
    "rating": 5.0,
    "method": "关键词：退房",
    "text": "距离合肥站很近的一家店，附近交通也很方便，地铁一号线和很多公交线路，附近吃东西的地方也很多。前台小姐姐很热心，因为我们火车是2点的，帮我们延迟退房时间了 房间蛮干净的，3人间一大一小两张床，很方便。",
    "aspects": [
      {
        "tag": "位置交通",
        "sentiment": "positive",
        "evidence": "距离合肥站很近的一家店，附近交通也很方便，地铁一号线和很多公交线路"
      },
      {
        "tag": "周边生活配套",
        "sentiment": "positive",
        "evidence": "附近吃东西的地方也很多"
      },
      {
        "tag": "服务",
        "sentiment": "positive",
        "evidence": "前台小姐姐很热心，因为我们火车是2点的，帮我们延迟退房时间了"
      },
      {
        "tag": "卫生",
        "sentiment": "positive",
        "evidence": "房间蛮干净的"
      },
      {
        "tag": "房间大小/床型",
        "sentiment": "positive",
        "evidence": "3人间一大一小两张床，很方便"
      }
    ]
  },
  {
    "id": "K003",
    "hotel": "K",
    "month": "2021-03",
    "rating": 1.0,
    "method": "关键词：退房",
    "text": "#隔音很差# #服务差# 凌晨四点多入住的，早上九点就开门打扫卫生，你们打扫卫生可真勤快。一直把十二点之前退房挂在嘴边，十一点就开始催退房或续住。走廊都比房间开空调暖和，隔音非常非常差，有点动静就能吵醒，听的很清楚。",
    "aspects": [
      {
        "tag": "隔音噪音",
        "sentiment": "negative",
        "evidence": "隔音非常非常差，有点动静就能吵醒，听的很清楚。"
      },
      {
        "tag": "服务",
        "sentiment": "negative",
        "evidence": "#服务差# 凌晨四点多入住的，早上九点就开门打扫卫生，你们打扫卫生可真勤快。"
      },
      {
        "tag": "入住退房",
        "sentiment": "negative",
        "evidence": "一直把十二点之前退房挂在嘴边，十一点就开始催退房或续住。"
      },
      {
        "tag": "其他设施",
        "sentiment": "negative",
        "evidence": "走廊都比房间开空调暖和"
      }
    ]
  },
  {
    "id": "K004",
    "hotel": "K",
    "month": "2020-12",
    "rating": 1.0,
    "method": "关键词：退房",
    "text": "#服务不好# #隔音差# 去哪开房间也没有遇到这种服务员，中午超时了，前台收我超时费就是啦，跑进来门也不敲，就刷房卡进来催我们走了，12点退房，12点半就跑进来了，酒店服务员是真不行",
    "aspects": [
      {
        "tag": "服务",
        "sentiment": "negative",
        "evidence": "服务不好"
      },
      {
        "tag": "隔音噪音",
        "sentiment": "negative",
        "evidence": "隔音差"
      },
      {
        "tag": "服务",
        "sentiment": "negative",
        "evidence": "跑进来门也不敲，就刷房卡进来催我们走了"
      },
      {
        "tag": "入住退房",
        "sentiment": "negative",
        "evidence": "中午超时了，前台收我超时费就是啦"
      }
    ]
  }
];
