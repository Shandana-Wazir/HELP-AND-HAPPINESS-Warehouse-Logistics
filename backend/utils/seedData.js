import Service from '../models/Service.js';
import CaseStudy from '../models/CaseStudy.js';
import Client from '../models/Client.js';
import WebsiteContent from '../models/WebsiteContent.js';

export const DEFAULT_SERVICES = [
  {
    slug: 'china-warehouse-services',
    category: 'warehousing',
    isCore: true,
    order: 1,
    icon: 'Warehouse',
    image: '/images/warehouse-interior.jpg',
    imageAlt: {
      en: 'HELP AND HAPPINESS organized warehouse racking and cargo staging in Songjiang, Shanghai',
      zh: '上海松江区和乐仓储有序的货架存储与货物作业区',
    },
    title: {
      en: 'China Warehouse Services',
      zh: '中国仓储服务',
    },
    shortDescription: {
      en: 'Flexible storage, real-time inventory management, and professional cargo handling at our own Shanghai facility.',
      zh: '位于上海的自营仓库，提供灵活存储、库存管理与专业货物操作服务。',
    },
    fullDescription: {
      en: 'Operating directly from our own warehouse in Songjiang District, Shanghai, we provide international buyers, e-commerce sellers, and manufacturers with reliable storage, receiving, inspection, and outbound dispatch tailored to your supply chain.',
      zh: '依托上海松江区自营仓库，我们为全球采购商、跨境电商卖家及制造企业提供安全可靠的收货入库、品质查验、库存管理及定制化出库发运服务。',
    },
    highlights: {
      en: [
        'Own directly operated warehouse in Songjiang, Shanghai',
        'Flexible short-term and long-term pallet or carton storage',
        'Accurate receiving, SKU tracking, and inventory reporting',
        'Dedicated support for overseas buyers and global supply chains',
      ],
      zh: [
        '上海松江区自营仓库，团队直接管控作业',
        '支持按托盘或按箱灵活安排短期与长期存储',
        '精准收货清点、SKU追踪与库存盘点报告',
        '专为海外采购商与跨境供应链提供本地仓储支持',
      ],
    },
    seo: {
      title: {
        en: 'China Warehouse Services | Shanghai 3PL Storage | HELP AND HAPPINESS',
        zh: '中国仓储服务 | 上海第三方仓储托管 | HELP AND HAPPINESS',
      },
      description: {
        en: 'Professional China warehouse services in Songjiang, Shanghai. Flexible storage, cargo inspection, inventory management, and supplier consolidation.',
        zh: '提供上海松江专业中国仓储服务，涵盖灵活存储、入库检验、库存管理与多供应商集货服务。',
      },
      h1: {
        en: 'China Warehouse Services in Shanghai',
        zh: '上海专业中国仓储服务',
      },
      keywords: [
        'China Warehouse Services',
        'China Warehousing & Logistics',
        'Shanghai Warehouse Services',
        'China 3PL Warehouse',
      ],
    },
  },
  {
    slug: 'china-transit-warehouse',
    category: 'warehousing',
    isCore: true,
    order: 2,
    icon: 'ArrowLeftRight',
    image: '/images/service-transit.jpg',
    imageAlt: {
      en: 'Commercial freight trucks docked at China transit warehouse loading bays in Shanghai',
      zh: '停靠在上海中转仓装卸月台的货运车辆',
    },
    title: {
      en: 'China Transit Warehouse',
      zh: '中国中转仓',
    },
    shortDescription: {
      en: 'Efficient staging and transfer point in Shanghai for incoming supplier cargo prior to international shipment.',
      zh: '在货物国际发运前，于上海提供高效的多批次暂存、分拨与中转衔接服务。',
    },
    fullDescription: {
      en: 'Our China Transit Warehouse acts as your operational buffer in Shanghai. Collect goods from suppliers across China, hold cargo safely during export preparation, verify documentation, and schedule smooth container or air dispatch.',
      zh: '我们的中国中转仓是您在上海的高效供应链缓冲中心。支持接收来自全国各地工厂的货物，在出口前完成暂存、理货、单证核对并衔接海运或空运发运。',
    },
    highlights: {
      en: [
        'Centralized receiving hub for suppliers across the Yangtze River Delta and China',
        'Cross-docking and rapid transfer scheduling',
        'Export preparation, palletizing, and shipping mark application',
        'Cost-effective buffer before ocean or air freight booking',
      ],
      zh: [
        '集中接收长三角及中国各地供应商来货',
        '支持快速越库中转与发运排期',
        '出口前打托、缠膜及箱唛标签规范作业',
        '有效降低国际头程运输前的衔接与等待成本',
      ],
    },
    seo: {
      title: {
        en: 'China Transit Warehouse | Shanghai Staging Hub | HELP AND HAPPINESS',
        zh: '中国中转仓 | 上海货物中转分拨中心 | HELP AND HAPPINESS',
      },
      description: {
        en: 'Use our Shanghai China transit warehouse to stage, inspect, and transfer supplier shipments seamlessly before global export.',
        zh: '依托上海中国中转仓，实现国内多批次货物暂存、质检与国际出口高效中转。',
      },
      h1: {
        en: 'China Transit Warehouse Solutions',
        zh: '中国中转仓解决方案',
      },
      keywords: ['China Transit Warehouse', 'China Overseas Warehouse', 'Asia Logistics Hub'],
    },
  },
  {
    slug: 'asia-logistics-hub',
    category: 'warehousing',
    isCore: false,
    order: 3,
    icon: 'Globe2',
    image: '/images/cargo-ship.jpg',
    imageAlt: {
      en: 'Deep-water port container ship and cranes supporting Asia logistics hub operations',
      zh: '支撑亚洲物流枢纽运作的深水港集装箱货轮与桥吊',
    },
    title: {
      en: 'Asia Logistics Hub',
      zh: '亚洲物流枢纽',
    },
    shortDescription: {
      en: 'Strategic Shanghai base connecting Chinese manufacturing corridors with regional Asian and global trade routes.',
      zh: '立足上海战略区位，高效连接中国制造基地与亚洲及全球贸易航线。',
    },
    fullDescription: {
      en: 'Located in Songjiang District, Shanghai, our facility bridges domestic production hubs with major air and sea gateways, helping international enterprises coordinate Asia-Pacific sourcing and regional fulfillment.',
      zh: '位于上海松江区的仓储基地紧密衔接国内产业带与上海海空运枢纽，协助跨国企业统筹亚太采购、区域备货与多市场分拨。',
    },
    highlights: {
      en: [
        'Proximity to Shanghai sea ports and international airports',
        'Supports regional Asia-Pacific distribution and export staging',
        'Bilingual English and Mandarin coordination team',
      ],
      zh: [
        '邻近上海主要海港与国际航空货运枢纽',
        '支持亚太区域备货分拨与全球出口集结',
        '中英双语团队直接对接海外总部与国内工厂',
      ],
    },
    seo: {
      title: {
        en: 'Asia Logistics Hub in Shanghai | HELP AND HAPPINESS',
        zh: '上海亚洲物流枢纽 | HELP AND HAPPINESS',
      },
      description: {
        en: 'Strategic Asia logistics hub in Shanghai supporting supplier coordination, regional storage, and global export freight.',
        zh: '上海亚洲物流枢纽，为国际企业提供区域仓储、供应链协同与出口物流服务。',
      },
      h1: {
        en: 'Strategic Asia Logistics Hub in Shanghai',
        zh: '上海战略级亚洲物流枢纽',
      },
      keywords: ['Asia Logistics Hub', 'Shanghai Warehousing & Logistics'],
    },
  },
  {
    slug: 'asia-cargo-consolidation-center',
    category: 'warehousing',
    isCore: false,
    order: 4,
    icon: 'Boxes',
    image: '/images/service-consolidation.jpg',
    imageAlt: {
      en: 'Warehouse specialist scanning export cartons in Asia cargo consolidation center',
      zh: '亚洲集货中心内操作员正在扫描待集拼出口纸箱',
    },
    title: {
      en: 'Asia Cargo Consolidation Center',
      zh: '亚洲货物集拼中心',
    },
    shortDescription: {
      en: 'Dedicated multi-supplier cargo consolidation center reducing freight costs and streamlining customs dispatch.',
      zh: '专业多供应商集货拼箱中心，优化装载空间并简化出口发运流程。',
    },
    fullDescription: {
      en: 'Combine partial shipments from multiple Chinese factories into organized LCL or FCL loads under one roof, with full carton counts, photo verification, and consolidated packing lists.',
      zh: '将来自不同工厂的零散货物集中至同一仓库统一验收、拍照核对、制作汇总装箱单并安排拼箱或整柜发运，大幅提升运输效率。',
    },
    highlights: {
      en: [
        'Multi-vendor receiving and batch verification',
        'Consolidated packing list and shipment documentation support',
        'Space optimization to lower per-unit freight expenses',
      ],
      zh: [
        '多供应商到货统一签收与批次核验',
        '规范化汇总装箱清单与单证协同',
        '科学配载提升空间利用率并降低单位运费',
      ],
    },
    seo: {
      title: {
        en: 'Asia Cargo Consolidation Center | Supplier Consolidation China',
        zh: '亚洲货物集拼中心 | 中国多供应商集货服务',
      },
      description: {
        en: 'Consolidate shipments from multiple Chinese suppliers at our Shanghai Asia Cargo Consolidation Center.',
        zh: '上海亚洲货物集拼中心，帮助海外买家高效整合中国多家供应商货物。',
      },
      h1: {
        en: 'Asia Cargo Consolidation Center',
        zh: '亚洲货物集拼中心',
      },
      keywords: ['Asia Cargo Consolidation Center', 'China Supplier Consolidation'],
    },
  },
  {
    slug: 'inventory-management',
    category: 'warehousing',
    isCore: false,
    order: 5,
    icon: 'ClipboardCheck',
    image: '/images/warehouse-interior.jpg',
    imageAlt: {
      en: 'Organized SKU inventory racking inside HELP AND HAPPINESS Shanghai warehouse',
      zh: '上海仓库内部规范管理的SKU库存货架',
    },
    title: {
      en: 'Inventory Management',
      zh: '库存管理',
    },
    shortDescription: {
      en: 'Structured SKU tracking, stock-in/stock-out records, and periodic inventory visibility for remote teams.',
      zh: '规范化的SKU编码管理、出入库记录及定期盘点，让海外团队随时掌握库存动态。',
    },
    fullDescription: {
      en: 'Maintain clear visibility over your inventory stored in China without maintaining a local branch. We track inbound batches, outbound allocations, and stock balances accurately.',
      zh: '无需自建本地团队，即可清晰掌握中国仓内货物动态。我们提供精准的批次入库登记、出库扣减记录及按需库存盘点报表。',
    },
    highlights: {
      en: [
        'Inbound and outbound batch tracking',
        'SKU labeling and shelf location control',
        'Transparent stock status reporting on request',
      ],
      zh: [
        '按批次记录入库、在库与出库明细',
        '标准化SKU标签与库位分区管理',
        '及时透明的库存余额与异常反馈机制',
      ],
    },
    seo: {
      title: {
        en: 'China Inventory Management Services | HELP AND HAPPINESS',
        zh: '中国库存管理服务 | 上海仓储库存托管 | HELP AND HAPPINESS',
      },
      description: {
        en: 'Accurate China inventory management in Shanghai with batch tracking, SKU control, and regular stock visibility.',
        zh: '提供上海仓库精准库存管理、批次追踪、库位管控与定期库存报表服务。',
      },
      h1: {
        en: 'China Inventory Management',
        zh: '中国库存管理服务',
      },
      keywords: ['China Inventory Management', 'China Storage Services'],
    },
  },
  {
    slug: 'cargo-receiving-inspection',
    category: 'warehousing',
    isCore: false,
    order: 6,
    icon: 'PackageCheck',
    image: '/images/service-consolidation.jpg',
    imageAlt: {
      en: 'Cargo receiving and visual carton inspection at Shanghai warehouse',
      zh: '上海仓库货物的入库清点与外箱查验作业',
    },
    title: {
      en: 'Cargo Receiving & Inspection',
      zh: '收货与验货服务',
    },
    shortDescription: {
      en: 'Careful unloading, carton quantity verification, outer damage checks, and photo documentation on arrival.',
      zh: '规范卸货签收、箱数清点、外包装破损检查及到货拍照留档服务。',
    },
    fullDescription: {
      en: 'Every incoming delivery from domestic suppliers is checked against your purchase order quantities and inspected for visible carton damage or moisture before storage.',
      zh: '所有国内供应商送达的货物均按订单明细进行核数签收，检查外箱完好度与受潮破损情况，并留存清晰影像记录。',
    },
    highlights: {
      en: [
        'Quantity verification against supplier delivery notes',
        'Visual carton condition and packaging integrity checks',
        'Arrival photo updates for remote buyers',
      ],
      zh: [
        '对照送货单核验实际到货箱数与件数',
        '外箱破损、受潮及封箱状态基础检查',
        '提供清晰的到货照片反馈给海外客户',
      ],
    },
    seo: {
      title: {
        en: 'Cargo Receiving & Inspection in Shanghai | HELP AND HAPPINESS',
        zh: '上海仓库收货与入库查验 | HELP AND HAPPINESS',
      },
      description: {
        en: 'Reliable cargo receiving, quantity counting, and visual arrival inspection at our Songjiang Shanghai warehouse.',
        zh: '上海松江仓库提供规范收货、件数核对及外观查验，保障供应链透明可控。',
      },
      h1: {
        en: 'Cargo Receiving & Inspection',
        zh: '货物收货与入库查验',
      },
      keywords: ['China Warehouse Services', 'Cargo Receiving & Inspection'],
    },
  },
  {
    slug: 'sorting-repacking',
    category: 'warehousing',
    isCore: false,
    order: 7,
    icon: 'Layers',
    image: '/images/warehouse-interior.jpg',
    imageAlt: {
      en: 'Cargo sorting and repacking station inside Shanghai logistics center',
      zh: '上海物流中心内的货物分拣与重新打包操作区',
    },
    title: {
      en: 'Sorting & Repacking',
      zh: '分拣与重新包装',
    },
    shortDescription: {
      en: 'SKU-level sorting, carton replacement, reinforcement, and export-ready repacking tailored to channel standards.',
      zh: '按SKU分类分拣、更换加固外箱及适配运输标准的重新打包服务。',
    },
    fullDescription: {
      en: 'Whether goods arrive in mixed cartons or fragile domestic packaging, our team sorts items by SKU or destination and repacks them into durable export cartons or palletized loads.',
      zh: '针对混装到货或国内简装货物，我们团队可按SKU或目的国进行精细分拣，并更换坚固外箱或进行打托加固，满足国际运输要求。',
    },
    highlights: {
      en: [
        'Multi-SKU sorting by order, batch, or destination market',
        'Damaged carton replacement and protective inner cushioning',
        'Export palletization and stretch-wrapping',
      ],
      zh: [
        '按订单、批次或目的市场分类分拣',
        '破损纸箱更换与缓冲保护材料加固',
        '出口标准打托、捆扎与缠绕膜防护',
      ],
    },
    seo: {
      title: {
        en: 'Warehouse Sorting & Repacking in China | HELP AND HAPPINESS',
        zh: '中国仓库货物分拣与重新包装 | HELP AND HAPPINESS',
      },
      description: {
        en: 'Professional cargo sorting, carton reinforcement, and export repacking services in Shanghai, China.',
        zh: '提供上海仓库专业货物分拣、纸箱加固及出口级重新包装服务。',
      },
      h1: {
        en: 'Sorting & Repacking Services',
        zh: '货物分拣与重新包装服务',
      },
      keywords: ['China Warehouse Fulfillment', 'Sorting & Repacking'],
    },
  },
  {
    slug: 'labeling-packaging',
    category: 'warehousing',
    isCore: false,
    order: 8,
    icon: 'Tag',
    image: '/images/service-consolidation.jpg',
    imageAlt: {
      en: 'Barcode labeling and export packaging preparation in Shanghai warehouse',
      zh: '上海仓库内的条码贴标与包装贴唛作业',
    },
    title: {
      en: 'Labeling & Packaging',
      zh: '贴标与包装服务',
    },
    shortDescription: {
      en: 'Accurate barcode sticking, shipping mark labeling, FNSKU/SKU preparation, and customized packaging.',
      zh: '精准张贴条码、FNSKU标签、外箱唛头及个性化包装加工服务。',
    },
    fullDescription: {
      en: 'Prepare your inventory for retail distribution, wholesale delivery, or cross-border fulfillment platforms with compliant barcode labels, country-of-origin stickers, and customized kitting.',
      zh: '按照您的零售渠道、批发交付或跨境平台要求，提供规范的条码粘贴、原产地标签、外箱唛头张贴及组合包装服务。',
    },
    highlights: {
      en: [
        'SKU barcode, shipping mark, and compliance label application',
        'Kitting, bundling, and retail-ready packaging prep',
        'Strict pre-dispatch label verification',
      ],
      zh: [
        'SKU条码、物流箱唛及合规标签精准粘贴',
        '支持组合套装打包与零售预包装处理',
        '出库前二次核对标签准确性',
      ],
    },
    seo: {
      title: {
        en: 'Warehouse Labeling & Packaging Services China | HELP AND HAPPINESS',
        zh: '中国仓库贴标与包装增值服务 | HELP AND HAPPINESS',
      },
      description: {
        en: 'Barcode labeling, shipping marks, and custom packaging services at our Shanghai warehouse.',
        zh: '上海仓库提供条码贴标、外箱唛头及定制包装服务，助力高效合规出货。',
      },
      h1: {
        en: 'Labeling & Packaging Preparation',
        zh: '专业贴标与包装准备服务',
      },
      keywords: ['China Warehouse Fulfillment', 'China 3PL Warehouse'],
    },
  },
  {
    slug: 'short-term-long-term-storage',
    category: 'warehousing',
    isCore: false,
    order: 9,
    icon: 'Clock',
    image: '/images/warehouse-interior.jpg',
    imageAlt: {
      en: 'Clean racked storage aisles for short-term and long-term cargo in Shanghai',
      zh: '上海仓库整洁安全的短期及长期货架存储通道',
    },
    title: {
      en: 'Short-Term & Long-Term Storage',
      zh: '短期与长期仓储',
    },
    shortDescription: {
      en: 'Scalable storage plans in Songjiang, Shanghai accommodating seasonal peaks, staging, or ongoing reserve stock.',
      zh: '上海松江仓库灵活存储方案，满足季节性备货、短期中转及长期安全库存需求。',
    },
    fullDescription: {
      en: 'Scale your storage footprint up or down according to production schedules and sales cycles without rigid long-term warehouse leases.',
      zh: '无需签订僵化的长期厂房租约，根据您的采购节奏与销售淡旺季灵活调整仓储面积与存储周期。',
    },
    highlights: {
      en: [
        'Clean, dry, monitored indoor warehousing in Songjiang District',
        'Flexible billing by duration and volume',
        'Seamless transition from storage to dispatch',
      ],
      zh: [
        '上海松江区整洁干燥、安全监控的室内仓储环境',
        '按实际库容与时间灵活核算存储方案',
        '库存随时无缝衔接国内配送或国际发运',
      ],
    },
    seo: {
      title: {
        en: 'Short-Term & Long-Term Storage in Shanghai | HELP AND HAPPINESS',
        zh: '上海短期与长期仓储服务 | HELP AND HAPPINESS',
      },
      description: {
        en: 'Flexible short-term and long-term cargo storage services in Songjiang District, Shanghai, China.',
        zh: '上海松江区提供灵活安全的短期中转与长期托管仓储服务。',
      },
      h1: {
        en: 'Short-Term & Long-Term Storage Solutions',
        zh: '短期与长期仓储解决方案',
      },
      keywords: ['China Storage Services', 'Shanghai Warehouse Services'],
    },
  },
  {
    slug: 'logistics-distribution',
    category: 'logistics',
    isCore: true,
    order: 10,
    icon: 'Truck',
    image: '/images/hero-logistics.jpg',
    imageAlt: {
      en: 'Modern logistics truck transporting consolidated cargo toward port and airport terminals',
      zh: '正在运送集拼货物的现代化物流卡车',
    },
    title: {
      en: 'Logistics & Distribution',
      zh: '物流与配送',
    },
    shortDescription: {
      en: 'Integrated domestic cargo collection, Shanghai warehousing distribution, and global freight coordination.',
      zh: '一体化的国内提货、上海仓储分拨及全球海空运物流协调服务。',
    },
    fullDescription: {
      en: 'Connect factory pickup, Shanghai warehouse processing, and domestic or international delivery under a single coordinated logistics workflow.',
      zh: '将工厂提货、上海仓内理货加工以及国内分拨或国际头程交付整合为统一高效的物流体系，减少中间沟通摩擦。',
    },
    highlights: {
      en: [
        'Single point of contact from factory pickup to final dispatch',
        'Coordinated domestic trucking and international shipping',
        'Flexible scheduling tailored to cargo readiness',
      ],
      zh: [
        '从工厂提货到出运交付全程专人协调',
        '国内公路运输与国际货运无缝协同',
        '依据货物就绪进度灵活定制发运方案',
      ],
    },
    seo: {
      title: {
        en: 'China Logistics & Distribution Services | HELP AND HAPPINESS',
        zh: '中国物流与配送服务 | 上海供应链物流 | HELP AND HAPPINESS',
      },
      description: {
        en: 'Comprehensive China logistics and distribution solutions from Shanghai including cargo collection, fulfillment, and international shipping coordination.',
        zh: '提供以上海为核心的中国物流与配送方案，涵盖上门提货、订单履行与国际运输协调。',
      },
      h1: {
        en: 'Integrated Logistics & Distribution in China',
        zh: '中国一体化物流与配送服务',
      },
      keywords: ['China Logistics Solutions', 'Shanghai Logistics Services'],
    },
  },
  {
    slug: 'cargo-consolidation',
    category: 'logistics',
    isCore: true,
    order: 11,
    icon: 'Combine',
    image: '/images/service-consolidation.jpg',
    imageAlt: {
      en: 'Multi-supplier cargo consolidation pallets prepared for export shipment',
      zh: '准备出口发运的多供应商集拼托盘货物',
    },
    title: {
      en: 'Cargo Consolidation',
      zh: '货物集拼',
    },
    shortDescription: {
      en: 'Combine goods from multiple suppliers across China into a single streamlined shipment from Shanghai.',
      zh: '将中国多家供应商的货物集中至上海仓库合并发运，省心省运费。',
    },
    fullDescription: {
      en: 'Sourcing from several Chinese suppliers often leads to fragmented shipments and high freight costs. We receive, verify, sort, and combine multiple factory orders into one consolidated export load.',
      zh: '向多家中国工厂采购时，分散发运往往增加高昂运费与清关复杂度。我们代您统一收货核对，合并打包后整批安排发运。',
    },
    highlights: {
      en: [
        'Receive shipments from multiple factories into one Shanghai hub',
        'Reduce duplicated documentation and LCL minimum charges',
        'Pre-shipment inspection and consolidated loading verification',
      ],
      zh: [
        '集中接收多家工厂发货至上海同一仓库',
        '大幅减少重复单证处理与零担最低收费',
        '发运前统一核对数量、拍照并监督装柜',
      ],
    },
    seo: {
      title: {
        en: 'China Cargo Consolidation | Multi-Supplier Consolidation Shanghai',
        zh: '中国货物集拼 | 上海多供应商合箱发运 | HELP AND HAPPINESS',
      },
      description: {
        en: 'Consolidate cargo from multiple Chinese suppliers in Shanghai to reduce shipping costs and simplify export logistics.',
        zh: '在上海集中整合中国多家供应商货物，优化运输成本并简化出口物流操作。',
      },
      h1: {
        en: 'China Cargo Consolidation Services',
        zh: '中国货物集拼服务',
      },
      keywords: ['China Cargo Consolidation', 'China Supplier Consolidation'],
    },
  },
  {
    slug: 'domestic-transportation',
    category: 'logistics',
    isCore: false,
    order: 12,
    icon: 'Navigation',
    image: '/images/service-transit.jpg',
    imageAlt: {
      en: 'Domestic Chinese freight trucks loading at Shanghai distribution hub',
      zh: '在上海配送中心装卸货物的国内干线货运卡车',
    },
    title: {
      en: 'Domestic Transportation',
      zh: '国内干线运输',
    },
    shortDescription: {
      en: 'Reliable road freight across Shanghai and major Chinese industrial provinces for inbound and outbound cargo.',
      zh: '覆盖上海及中国主要工业省份的稳定公路整车与零担运输服务。',
    },
    fullDescription: {
      en: 'Coordinate dedicated truckload or LTL domestic transport between Chinese manufacturing hubs, our Songjiang warehouse, domestic distribution centers, and port terminals.',
      zh: '统筹国内产业带工厂至上海松江仓库、国内各城市分拨中心及港区码头之间的整车（FTL）与零担（LTL）公路货运。',
    },
    highlights: {
      en: [
        'Full truckload (FTL) and less-than-truckload (LTL) options',
        'Direct port and airport drayage in Shanghai',
        'Scheduled regional deliveries across China',
      ],
      zh: [
        '灵活提供国内整车与零担公路运输',
        '上海港区与机场专线短驳提还箱',
        '覆盖全国重点城市的计划性分拨配送',
      ],
    },
    seo: {
      title: {
        en: 'China Domestic Transportation & Trucking | HELP AND HAPPINESS',
        zh: '中国国内运输与公路货运 | HELP AND HAPPINESS',
      },
      description: {
        en: 'Dependable domestic trucking and freight coordination across Shanghai and Chinese manufacturing regions.',
        zh: '提供覆盖上海及全国工业城市的稳定国内公路运输与港区短驳服务。',
      },
      h1: {
        en: 'Domestic Transportation in China',
        zh: '中国国内物流运输服务',
      },
      keywords: ['Shanghai Logistics Services', 'China Logistics Solutions'],
    },
  },
  {
    slug: 'cargo-collection',
    category: 'logistics',
    isCore: false,
    order: 13,
    icon: 'PackagePlus',
    image: '/images/service-transit.jpg',
    imageAlt: {
      en: 'Scheduled supplier cargo collection dispatch from Shanghai hub',
      zh: '从上海枢纽调度的供应商上门提货服务',
    },
    title: {
      en: 'Cargo Collection',
      zh: '上门提货',
    },
    shortDescription: {
      en: 'Coordinated pickup directly from Chinese factories and wholesale markets into our Shanghai warehouse.',
      zh: '直接协调车辆前往中国工厂或批发市场提货并安全运抵上海仓库。',
    },
    fullDescription: {
      en: 'Simplify supplier coordination—our team arranges scheduled pickups directly from your vendors in Jiangsu, Zhejiang, Shanghai, and broader manufacturing hubs.',
      zh: '无需海外采购团队逐一跟进工厂发货，由我们统一预约车辆前往江浙沪及各地工厂上门提货，安全入库上海仓。',
    },
    highlights: {
      en: [
        'Factory-gate pickup scheduling with supplier contacts',
        'Pickup verification and transit tracking to warehouse',
        'Ideal for multi-supplier procurement schedules',
      ],
      zh: [
        '直接对接国内供应商预约上门提货时间',
        '提货现场清点核验并全程跟踪运抵仓库',
        '特别适合多工厂分散采购客户',
      ],
    },
    seo: {
      title: {
        en: 'Supplier Cargo Collection in China | HELP AND HAPPINESS',
        zh: '中国工厂上门提货服务 | HELP AND HAPPINESS',
      },
      description: {
        en: 'Scheduled factory pickup and supplier cargo collection into our Shanghai warehouse.',
        zh: '提供中国工厂及市场直接上门提货并集货至上海仓库的一站式服务。',
      },
      h1: {
        en: 'Supplier Cargo Collection Services',
        zh: '中国供应商上门提货服务',
      },
      keywords: ['China Supplier Consolidation', 'China Logistics Solutions'],
    },
  },
  {
    slug: 'order-fulfillment',
    category: 'logistics',
    isCore: false,
    order: 14,
    icon: 'CheckCircle2',
    image: '/images/service-consolidation.jpg',
    imageAlt: {
      en: 'Pick, pack, and order fulfillment operation inside Shanghai warehouse',
      zh: '上海仓库内的拣货、打包与订单履约作业',
    },
    title: {
      en: 'Order Fulfillment',
      zh: '订单履约',
    },
    shortDescription: {
      en: 'Accurate pick-and-pack fulfillment for B2B wholesale orders and cross-border e-commerce shipments.',
      zh: '面向B2B批发订单与跨境电商包裹的精准拣货、打包与履约发运服务。',
    },
    fullDescription: {
      en: 'From multi-SKU wholesale replenishment to individual parcel preparation, our fulfillment workflow ensures accurate picking, protective packing, and timely courier or freight handover.',
      zh: '无论是B2B多SKU门店补货还是跨境电商订单出库，我们的履约团队均严格执行复核拣货、安全封装与准时交运。',
    },
    highlights: {
      en: [
        'Pick-and-pack accuracy for multi-SKU orders',
        'Support for both B2B wholesale and e-commerce channels',
        'Custom packing slips and outbound dispatch reporting',
      ],
      zh: [
        '多SKU订单精准拣货与二次复核打包',
        '兼顾B2B批发补货与跨境电商履约需求',
        '支持随箱单据配置与每日发运反馈',
      ],
    },
    seo: {
      title: {
        en: 'China Warehouse Order Fulfillment | Shanghai 3PL | HELP AND HAPPINESS',
        zh: '中国仓库订单履约与一件代发 | 上海3PL | HELP AND HAPPINESS',
      },
      description: {
        en: 'Reliable China warehouse order fulfillment and pick-and-pack services from Songjiang, Shanghai.',
        zh: '上海松江仓库提供精准可靠的订单履约、拣货打包与分拨发运服务。',
      },
      h1: {
        en: 'Order Fulfillment Services in Shanghai',
        zh: '上海仓储订单履约服务',
      },
      keywords: ['China Warehouse Fulfillment', 'China 3PL Warehouse'],
    },
  },
  {
    slug: 'shanghai-warehousing-distribution',
    category: 'logistics',
    isCore: false,
    order: 15,
    icon: 'MapPin',
    image: '/images/warehouse-interior.jpg',
    imageAlt: {
      en: 'Shanghai Songjiang warehouse and regional distribution staging lanes',
      zh: '上海松江仓储与区域分拨待发区',
    },
    title: {
      en: 'Shanghai Warehousing & Distribution',
      zh: '上海仓储与分拨配送',
    },
    shortDescription: {
      en: 'Integrated storage and regional distribution based in Songjiang District, Shanghai International SME City.',
      zh: '依托上海松江区国际中小企业城，提供本地化仓储与华东及全国分拨配送。',
    },
    fullDescription: {
      en: 'Strategically positioned in Songjiang District, our warehouse serves both inbound retail distribution across Shanghai and Yangtze River Delta and outbound export staging.',
      zh: '坐落于上海松江区，同时胜任本地商超零售门店分拨配送与国际出口集结装运，双通道高效协同。',
    },
    highlights: {
      en: [
        'Located at No. 261 Sanbin Road, Songjiang District, Shanghai',
        'Supports scheduled regional store and hub deliveries',
        'Direct integration with sorting and inventory control',
      ],
      zh: [
        '位于上海市松江区三滨路261号，区位交通便捷',
        '支持区域门店、商超及分拨中心按期配送',
        '与仓内分拣、盘点及库存控制系统紧密联动',
      ],
    },
    seo: {
      title: {
        en: 'Shanghai Warehousing & Distribution | Songjiang Hub | HELP AND HAPPINESS',
        zh: '上海仓储与分拨配送 | 松江物流基地 | HELP AND HAPPINESS',
      },
      description: {
        en: 'Dedicated Shanghai warehousing and distribution services operating from our Songjiang District facility.',
        zh: '依托上海松江自营基地，提供专业的上海仓储与多渠道分拨配送服务。',
      },
      h1: {
        en: 'Shanghai Warehousing & Distribution',
        zh: '上海仓储与分拨配送',
      },
      keywords: ['Shanghai Warehousing & Distribution', 'Shanghai Warehousing & Logistics'],
    },
  },
  {
    slug: 'international-shipping-coordination',
    category: 'logistics',
    isCore: false,
    order: 16,
    icon: 'Ship',
    image: '/images/cargo-plane.jpg',
    imageAlt: {
      en: 'Cargo freighter aircraft and port container stacks for international shipping coordination',
      zh: '国际货运航空与港口集装箱协同运输',
    },
    title: {
      en: 'International Shipping Coordination',
      zh: '国际货运协调',
    },
    shortDescription: {
      en: 'Seamless handover and scheduling with ocean freight, air freight, and express carriers from China.',
      zh: '高效对接海运、空运及国际快递渠道，协调订舱交货与出运安排。',
    },
    fullDescription: {
      en: 'We coordinate outbound cargo readiness with your designated freight forwarders or trusted shipping partners across sea freight (FCL/LCL), air cargo, and international courier networks.',
      zh: '无论是客户指定货代还是我司协作渠道，我们均能高效配合完成海运整箱/拼箱、空运及国际快递的交货排期与现场交接。',
    },
    highlights: {
      en: [
        'FCL, LCL, air freight, and express handover coordination',
        'Container loading supervision at our Shanghai warehouse',
        'Documentation readiness and shipment tracking communication',
      ],
      zh: [
        '支持海运整柜、散货拼箱、空运及国际快递交接',
        '上海仓库现场装柜监装与封签核对',
        '协助单证衔接与出运节点沟通反馈',
      ],
    },
    seo: {
      title: {
        en: 'International Shipping Coordination from Shanghai | HELP AND HAPPINESS',
        zh: '上海国际货运协调服务 | HELP AND HAPPINESS',
      },
      description: {
        en: 'Coordinate ocean, air, and express shipments smoothly out of Shanghai with HELP AND HAPPINESS.',
        zh: '从上海仓库高效对接海运、空运及国际快递渠道，保障货物顺利出运。',
      },
      h1: {
        en: 'International Shipping Coordination',
        zh: '国际货运协调服务',
      },
      keywords: ['China Warehousing & Logistics', 'China Cross-Border Logistics'],
    },
  },
  {
    slug: 'cross-border-import-export-coordination',
    category: 'logistics',
    isCore: false,
    order: 17,
    icon: 'FileCheck2',
    image: '/images/cargo-ship.jpg',
    imageAlt: {
      en: 'International container port operations supporting cross-border import and export logistics',
      zh: '支持跨境与进出口物流协同的国际集装箱港口',
    },
    title: {
      en: 'Cross-Border & Import/Export Coordination',
      zh: '跨境与进出口物流协调',
    },
    shortDescription: {
      en: 'End-to-end operational support for cross-border logistics and import/export shipment workflows.',
      zh: '为中国跨境电商及进出口贸易企业提供全流程物流与单证协作支持。',
    },
    fullDescription: {
      en: 'Navigate China cross-border and import/export workflows confidently. We help align supplier packing documentation, warehouse inspection, and export handover timelines with your trade compliance team.',
      zh: '协助企业梳理中国跨境及进出口物流各环节，衔接供应商装箱资料、仓库检验、合规标签及口岸发运计划，降低延误风险。',
    },
    highlights: {
      en: [
        'Cross-border e-commerce and B2B trade logistics support',
        'Packing list, invoice, and shipping mark alignment',
        'Dedicated bilingual point of contact in Shanghai',
      ],
      zh: [
        '兼顾跨境电商物流与传统一般贸易进出口支持',
        '协助核对装箱单、商业发票及外箱唛头一致性',
        '上海本地双语客服全程跟进沟通',
      ],
    },
    seo: {
      title: {
        en: 'China Cross-Border & Import/Export Logistics Coordination | HELP AND HAPPINESS',
        zh: '中国跨境及进出口物流协调 | HELP AND HAPPINESS',
      },
      description: {
        en: 'Cross-border logistics support and import/export coordination from Shanghai, China.',
        zh: '提供以上海为核心的中国跨境物流支持与进出口业务协调服务。',
      },
      h1: {
        en: 'Cross-Border & Import/Export Logistics Coordination',
        zh: '跨境与进出口物流协调服务',
      },
      keywords: ['China Cross-Border Logistics', 'China Logistics Solutions'],
    },
  },
];

export const DEFAULT_CASE_STUDIES = [
  {
    slug: 'ecommerce-multi-sku-consolidation-model',
    category: 'E-commerce Logistics',
    isPlaceholder: true,
    isPublished: true,
    order: 1,
    image: '/images/service-consolidation.jpg',
    imageAlt: {
      en: 'E-commerce multi-SKU sorting and consolidation staging in Shanghai warehouse',
      zh: '上海仓库内的跨境电商多SKU分拣与集拼演示区',
    },
    title: {
      en: 'Illustrative Case Framework: Multi-Supplier E-commerce Consolidation',
      zh: '案例演示模板：跨境电商多供应商集货与贴标出库',
    },
    customerIndustry: {
      en: 'Cross-Border E-commerce Brand (Illustrative Placeholder)',
      zh: '跨境电商品牌（演示模板，待发布真实授权案例）',
    },
    customerRequirements: {
      en: 'Collect small-to-medium batches from multiple domestic manufacturers, verify carton counts, apply SKU barcode labels, and consolidate into scheduled overseas shipments.',
      zh: '需要从国内多家工厂收集不同批次货物，入库清点数量、统一加贴SKU条码并合并安排海外发运。',
    },
    challenges: {
      en: 'Separate factory dispatches created fragmented tracking, inconsistent carton labeling, and high per-shipment freight costs.',
      zh: '工厂分散发货导致到货进度不统一、标签规范不一，且单独发运国际运费偏高。',
    },
    ourSolution: {
      en: 'Centralized receiving at our Songjiang warehouse, SKU-level sorting, standardized barcode labeling, and batch consolidation prior to outbound dispatch.',
      zh: '通过上海松江仓库集中收货、按SKU分拣贴标、整合装箱后统一安排头程出运。',
    },
    warehouseProcess: {
      en: [
        'Cargo Collection & Receiving',
        'Carton Count & Visual Check',
        'SKU Sorting & Barcode Labeling',
        'Export Consolidation & Handover',
      ],
      zh: [
        '多工厂提货与入库清点',
        '外箱查验与数量核对',
        'SKU分拣与条码标签粘贴',
        '合并打包与国际货运交接',
      ],
    },
    results: {
      en: 'Placeholder framework illustrating our standard e-commerce consolidation workflow. Verified client results will be published here once approved.',
      zh: '此项为标准电商集货业务流程演示框架。真实客户项目成果将在获得客户授权后由管理员发布。',
    },
    seo: {
      title: {
        en: 'E-commerce Logistics Case Model | HELP AND HAPPINESS',
        zh: '跨境电商物流方案案例演示 | HELP AND HAPPINESS',
      },
      description: {
        en: 'Illustrative framework showing how HELP AND HAPPINESS manages e-commerce receiving, labeling, and consolidation in Shanghai.',
        zh: '展示和乐仓储如何通过上海仓库支持电商客户完成收货、贴标与集货发运的流程框架。',
      },
      h1: {
        en: 'E-commerce Logistics Case Framework',
        zh: '跨境电商物流方案框架',
      },
    },
  },
  {
    slug: 'international-procurement-hub-model',
    category: 'International Procurement',
    isPlaceholder: true,
    isPublished: true,
    order: 2,
    image: '/images/warehouse-interior.jpg',
    imageAlt: {
      en: 'International procurement staging pallets inside Songjiang Shanghai warehouse',
      zh: '上海松江仓库内的国际采购货物暂存与集拼托盘',
    },
    title: {
      en: 'Illustrative Case Framework: Overseas Buyer Supplier Consolidation',
      zh: '案例演示模板：海外采购商中国多工厂集货中转',
    },
    customerIndustry: {
      en: 'International Trading & Procurement Company (Illustrative Placeholder)',
      zh: '国际采购与贸易企业（演示模板，待发布真实授权案例）',
    },
    customerRequirements: {
      en: 'Operate a dependable Shanghai staging point to hold goods from multiple factories until all purchase orders are complete for container loading.',
      zh: '需要在上海设立稳定的中转基地，分批接收不同工厂货物，待采购订单齐套后统一装柜出口。',
    },
    challenges: {
      en: 'Suppliers finish production on different schedules, creating storage bottlenecks at factories and risk of missed vessel cut-offs.',
      zh: '各工厂交期不一致，厂内无法长期堆存，且极易影响整体船期衔接。',
    },
    ourSolution: {
      en: 'Dedicated China Transit Warehouse allocation in Songjiang with arrival inspection photos, unified inventory lists, and coordinated container loading.',
      zh: '在松江仓库预留专属暂存库位，提供到货拍照确认、汇总库存清单及统一装柜协调。',
    },
    warehouseProcess: {
      en: [
        'Staggered Factory Receiving',
        'Arrival Photo Verification',
        'Short-Term Buffer Storage',
        'Unified Container Loading',
      ],
      zh: [
        '分批接收工厂来货',
        '入库验收与照片反馈',
        '安全短期中转存储',
        '订单齐套后统一装柜出运',
      ],
    },
    results: {
      en: 'Placeholder operational model. Verified procurement metrics and client stories are added through the Admin Dashboard once authorized.',
      zh: '此项为国际采购中转操作模型演示，真实数据与客户评价将在授权后更新发布。',
    },
    seo: {
      title: {
        en: 'International Procurement Case Model | HELP AND HAPPINESS',
        zh: '国际采购仓储中转案例演示 | HELP AND HAPPINESS',
      },
      description: {
        en: 'Illustrative China transit warehouse workflow for international procurement teams sourcing across multiple factories.',
        zh: '面向国际采购团队的上海中国中转仓与多供应商协同方案演示。',
      },
      h1: {
        en: 'International Procurement Case Framework',
        zh: '国际采购物流方案框架',
      },
    },
  },
  {
    slug: 'retail-distribution-shanghai-model',
    category: 'Retail & Distribution',
    isPlaceholder: true,
    isPublished: true,
    order: 3,
    image: '/images/service-transit.jpg',
    imageAlt: {
      en: 'Distribution trucks staged at Shanghai warehouse bays for retail deliveries',
      zh: '上海配送中心装卸门前待命的区域零售配送车辆',
    },
    title: {
      en: 'Illustrative Case Framework: Shanghai Regional Retail Replenishment',
      zh: '案例演示模板：上海及周边商超零售分拨配送',
    },
    customerIndustry: {
      en: 'Retail & Wholesale Distribution (Illustrative Placeholder)',
      zh: '商超零售与批发分销（演示模板，待发布真实授权案例）',
    },
    customerRequirements: {
      en: 'Store replenishment stock in Shanghai, sort goods into batch allocations, and coordinate scheduled local deliveries.',
      zh: '需在上海仓库常备周转库存，按批次回拣分装并配合门店时间窗口进行配送。',
    },
    challenges: {
      en: 'Strict receiving time slots and frequent SKU assortment updates require clean organization and responsive warehouse coordination.',
      zh: '末端门店收货窗口严格，SKU品项调整频繁，对仓储分拣准确性与发运响应速度要求高。',
    },
    ourSolution: {
      en: 'Organized SKU racking, batch sorting and repacking, and scheduled domestic truck dispatch from Songjiang District.',
      zh: '利用松江仓库清晰库位管理、快速分拣换箱与计划性城市配送车队实现准时交付。',
    },
    warehouseProcess: {
      en: [
        'Bulk Inbound Storage',
        'Store-Level Batch Sorting',
        'Protective Repacking & Labeling',
        'Scheduled Domestic Delivery',
      ],
      zh: [
        '大宗入库上架存储',
        '按门店需求批次分拣',
        '防护打包与配送贴标',
        '国内公路按期送达',
      ],
    },
    results: {
      en: 'Placeholder workflow demonstrating regional retail distribution capabilities from Songjiang, Shanghai.',
      zh: '展示上海松江仓库区域零售分拨与配送能力的操作演示模板。',
    },
    seo: {
      title: {
        en: 'Retail & Distribution Case Model | HELP AND HAPPINESS',
        zh: '零售与分拨配送案例演示 | HELP AND HAPPINESS',
      },
      description: {
        en: 'Illustrative Shanghai warehousing and regional retail replenishment workflow.',
        zh: '上海仓储与区域商超分拨补货标准流程演示。',
      },
      h1: {
        en: 'Retail & Distribution Case Framework',
        zh: '零售与分拨配送方案框架',
      },
    },
  },
  {
    slug: 'international-trade-export-staging-model',
    category: 'International Trade',
    isPlaceholder: true,
    isPublished: true,
    order: 4,
    image: '/images/cargo-ship.jpg',
    imageAlt: {
      en: 'Ocean freight vessel loading export containers supported by Shanghai staging warehouse',
      zh: '上海出口集结仓支撑的海运集装箱出口作业',
    },
    title: {
      en: 'Illustrative Case Framework: Cross-Border Export Staging & Documentation',
      zh: '案例演示模板：国际贸易出口集结与出运协同',
    },
    customerIndustry: {
      en: 'Export Trading & Manufacturing (Illustrative Placeholder)',
      zh: '进出口贸易与制造企业（演示模板，待发布真实授权案例）',
    },
    customerRequirements: {
      en: 'Hold manufactured goods prior to export booking, reinforce export cartons, and align shipping marks with customs documentation.',
      zh: '需在出口订舱前完成成品暂存、出口纸箱加固及按报关单证要求核对外箱唛头。',
    },
    challenges: {
      en: 'Export shipments often face tight port cut-off windows and require accurate alignment between physical cartons and packing lists.',
      zh: '出口港口截关时间紧凑，要求实物件数、箱唛与装箱单据高度一致。',
    },
    ourSolution: {
      en: 'Pre-export inspection, palletization, shipping mark application, and direct port drayage coordination out of Shanghai.',
      zh: '提供出运前核数查验、打托加固、唛头张贴及上海港区短驳联动，确保顺畅出运。',
    },
    warehouseProcess: {
      en: [
        'Pre-Export Warehouse Receiving',
        'Repacking & Pallet Reinforcement',
        'Shipping Mark & Document Check',
        'Port Handover Coordination',
      ],
      zh: [
        '出口货物入库接收',
        '外箱加固与打托处理',
        '箱唛核对与单证匹配',
        '港区交接与发运协调',
      ],
    },
    results: {
      en: 'Placeholder trade logistics model. Verified case results will be published as approved by clients.',
      zh: '国际贸易出口仓储协同演示模板，后续将随真实项目授权逐步更新。',
    },
    seo: {
      title: {
        en: 'International Trade Logistics Case Model | HELP AND HAPPINESS',
        zh: '国际贸易出口物流案例演示 | HELP AND HAPPINESS',
      },
      description: {
        en: 'Illustrative export staging and international shipping coordination model from Shanghai.',
        zh: '展示上海仓库出口集结、包装核对与国际货运协同的标准操作模型。',
      },
      h1: {
        en: 'International Trade Case Framework',
        zh: '国际贸易物流方案框架',
      },
    },
  },
];

export const DEFAULT_CLIENTS = [
  {
    name: {
      en: 'Pinduoduo',
      zh: '拼多多 (Pinduoduo)',
    },
    industry: {
      en: 'E-commerce Platform',
      zh: '电商平台',
    },
    description: {
      en: 'Referenced in client planning documentation. Logo remains hidden on the public website until written brand authorization is confirmed.',
      zh: '客户规划资料中提及的企业，在取得正式书面商标使用授权前不在官网公开展示标识。',
    },
    logoUrl: '',
    logoAlt: {
      en: 'Pinduoduo partner logo (pending authorization)',
      zh: '拼多多合作伙伴标识（待授权）',
    },
    isAuthorized: false,
    authorizationNote: 'Pending written logo authorization before public display.',
    order: 1,
  },
  {
    name: {
      en: 'FamilyMart',
      zh: '全家 (FamilyMart)',
    },
    industry: {
      en: 'Convenience Retail',
      zh: '便利零售连锁',
    },
    description: {
      en: 'Referenced in client planning documentation. Logo remains hidden on the public website until written brand authorization is confirmed.',
      zh: '客户规划资料中提及的企业，在取得正式书面商标使用授权前不在官网公开展示标识。',
    },
    logoUrl: '',
    logoAlt: {
      en: 'FamilyMart partner logo (pending authorization)',
      zh: '全家合作伙伴标识（待授权）',
    },
    isAuthorized: false,
    authorizationNote: 'Pending written logo authorization before public display.',
    order: 2,
  },
];

export const DEFAULT_CONTENT = {
  home: {
    heroEyebrow: {
      en: 'YOUR TRUSTED WAREHOUSING & LOGISTICS PARTNER IN CHINA',
      zh: '您值得信赖的中国仓储与国际物流合作伙伴',
    },
    heroTitlePrefix: {
      en: 'Your Gateway to China Warehousing &',
      zh: '通往中国仓储与',
    },
    heroTitleAccent: {
      en: 'Global Logistics',
      zh: '全球物流的门户',
    },
    heroSlogan: {
      en: 'Store. Manage. Consolidate. Deliver.',
      zh: '存储 · 管理 · 集拼 · 交付',
    },
    heroDescription: {
      en: 'Based in Shanghai, China, HELP AND HAPPINESS provides professional warehousing, inventory management, cargo consolidation, and logistics solutions for businesses worldwide.',
      zh: '立足中国上海，HELP AND HAPPINESS（和乐仓储物流）为全球企业提供专业仓储、库存管理、货物集拼及一体化物流解决方案。',
    },
    heroImage: '/images/hero-logistics.jpg',
    heroImageAlt: {
      en: 'HELP AND HAPPINESS logistics truck, container port, and cargo freighter connecting Shanghai warehousing to global markets',
      zh: '连接上海仓储与全球市场的和乐物流货运卡车、集装箱港口及货运飞机',
    },
    warehouseImage: '/images/warehouse-interior.jpg',
    warehouseImageAlt: {
      en: 'HELP AND HAPPINESS own warehouse in Songjiang District, Shanghai',
      zh: '位于上海松江区的HELP AND HAPPINESS自营仓库内部实景',
    },
    whyChooseImage: '/images/cargo-ship.jpg',
    whyChooseImageAlt: {
      en: 'International container ship docked at deep-water port connecting China supply chains worldwide',
      zh: '停靠深水港的国际集装箱货轮连接中国供应链与全球市场',
    },
    spotlightImage: '/images/cargo-plane.jpg',
    spotlightImageAlt: {
      en: 'Cargo freighter aircraft rising above container stacks for global logistics dispatch',
      zh: '从集装箱堆场上空起飞的国际货运飞机',
    },
    ctaBannerImage: '/images/hero-logistics.jpg',
    ctaBannerImageAlt: {
      en: 'Logistics transport fleet ready to move your cargo from Shanghai worldwide',
      zh: '准备将您的货物从上海发往全球的专业物流运输车队',
    },
    whyChooseUs: [
      {
        icon: 'Warehouse',
        title: { en: 'Our Own Warehouse', zh: '自营实体仓库' },
        description: {
          en: 'Direct operation and quality control inside our dedicated Songjiang warehouse.',
          zh: '上海松江自营仓库，自有团队直接管控货物安全与作业质量。',
        },
      },
      {
        icon: 'MapPin',
        title: { en: 'Strategic Shanghai Location', zh: '上海战略区位' },
        description: {
          en: 'Positioned in Shanghai International SME City with rapid port and airport access.',
          zh: '坐落于上海国际中小企业城，便捷连通上海港与国际航空枢纽。',
        },
      },
      {
        icon: 'SlidersHorizontal',
        title: { en: 'Flexible Solutions', zh: '灵活定制方案' },
        description: {
          en: 'Tailored storage terms, repacking, and consolidation scaled to your shipment size.',
          zh: '根据货量与周期灵活定制存储方案、分拣包装与集拼出运计划。',
        },
      },
      {
        icon: 'Globe2',
        title: { en: 'Global Business Support', zh: '全球业务支持' },
        description: {
          en: 'Bilingual English & Chinese coordination supporting overseas buyers worldwide.',
          zh: '中英双语服务团队，高效对接全球进口商、电商及跨国采购团队。',
        },
      },
      {
        icon: 'Layers',
        title: { en: 'Integrated Logistics', zh: '一体化物流协同' },
        description: {
          en: 'Unified domestic collection, storage, sorting, and international shipping handover.',
          zh: '整合国内提货、仓储理货、分拣拼箱与国际货运交接全链条服务。',
        },
      },
      {
        icon: 'ShieldCheck',
        title: { en: 'Professional Service', zh: '专业规范服务' },
        description: {
          en: 'Reliable communication, transparent arrival inspection, and consistent execution.',
          zh: '严谨规范的操作流程、透明的到货核验反馈与持久稳定的服务承诺。',
        },
      },
    ],
    whoWeServe: [
      {
        title: { en: 'Importers & Exporters', zh: '进出口贸易商' },
        subtitle: {
          en: 'Cross-border cargo staging and export consolidation',
          zh: '跨境集货暂存与出口装运协同',
        },
        image: '/images/cargo-ship.jpg',
      },
      {
        title: { en: 'E-commerce Businesses', zh: '跨境电商企业' },
        subtitle: {
          en: 'SKU sorting, barcode labeling, and fulfillment prep',
          zh: 'SKU分拣、条码贴标与履约预处理',
        },
        image: '/images/service-consolidation.jpg',
      },
      {
        title: { en: 'Wholesale Distributors', zh: '批发分销商' },
        subtitle: {
          en: 'Bulk pallet storage and regional replenishment',
          zh: '整托存储与区域批量补货配送',
        },
        image: '/images/warehouse-interior.jpg',
      },
      {
        title: { en: 'Retail Businesses', zh: '零售连锁企业' },
        subtitle: {
          en: 'Store-ready sorting, repacking, and scheduled dispatch',
          zh: '按店分拣、精细打包与定时配送',
        },
        image: '/images/service-transit.jpg',
      },
      {
        title: { en: 'Manufacturers', zh: '生产制造企业' },
        subtitle: {
          en: 'Buffer storage and domestic/export dispatch support',
          zh: '成品缓冲仓储与内外销发运支持',
        },
        image: '/images/hero-logistics.jpg',
      },
      {
        title: { en: 'Trading & Procurement Companies', zh: '贸易与采购公司' },
        subtitle: {
          en: 'Multi-supplier collection and unified container loading',
          zh: '多工厂提货汇总与统一装柜出口',
        },
        image: '/images/cargo-plane.jpg',
      },
    ],
  },
  about: {
    headline: {
      en: 'Your Trusted Partner for Warehousing & Logistics in China.',
      zh: '您值得信赖的中国仓储与物流合作伙伴。',
    },
    profile: {
      en: 'HELP AND HAPPINESS WAREHOUSE AND LOGISTICS is a Shanghai-based warehousing and logistics provider operating its own warehouse in Songjiang District. Our core operations cover cargo receiving, storage, inventory management, sorting, repacking, consolidation, and distribution for domestic and international businesses.',
      zh: 'HELP AND HAPPINESS（和乐仓储物流）是一家扎根中国上海的专业仓储与物流服务商，在松江区拥有自营仓库。我们的核心业务涵盖收货入库、安全存储、库存管理、分类分拣、重新打包、多方集拼及国内国际配送协调。',
    },
    mission: {
      en: 'Provide reliable, flexible, and efficient warehousing and logistics solutions tailored to modern supply chains.',
      zh: '为现代供应链提供可靠、灵活、高效的仓储与物流解决方案。',
    },
    vision: {
      en: 'Become a trusted China-based warehousing and logistics hub connecting Chinese suppliers with global businesses.',
      zh: '成为值得信赖的中国仓储与物流枢纽，连接中国优质供应链与全球商业市场。',
    },
    values: [
      { en: 'Reliability', zh: '可靠稳健' },
      { en: 'Efficiency', zh: '高效执行' },
      { en: 'Professionalism', zh: '专业规范' },
      { en: 'Flexibility', zh: '灵活应变' },
      { en: 'Customer Satisfaction', zh: '客户至上' },
      { en: 'Long-Term Partnerships', zh: '长期合作共赢' },
    ],
    warehouseAddress: {
      en: 'No. 261 Sanbin Road, Shanghai International SME City, Songjiang District, Shanghai, China.',
      zh: '中国上海市松江区国际中小企业城三滨路261号',
    },
  },
  contact: {
    headline: {
      en: 'We believe that strong partnerships are built on trust, efficiency, and consistent service.',
      zh: '我们坚信，稳固的商业合作源于信任、效率与始终如一的专业服务。',
    },
    companyName: 'HELP AND HAPPINESS WAREHOUSE AND LOGISTICS',
    legalName: 'Shanghai Zhufu International Trading Co., Ltd.',
    legalVerificationNote: {
      en: 'Confirm the registered English legal name before final public legal filings.',
      zh: '正式对外发布法律声明前请再次核准英文工商注册全称。',
    },
    address: {
      en: 'No. 261 Sanbin Road, Shanghai International SME City, Songjiang District, Shanghai, China.',
      zh: '中国上海市松江区国际中小企业城三滨路261号',
    },
    contactPerson: 'Justina Han',
    whatsapp: '+86 18916909892',
    email: 'justinahan@helpandhappinesss.com',
  },
  footer: {
    tagline: {
      en: 'Your Trusted Warehousing & Logistics Partner in China.',
      zh: '您值得信赖的中国仓储与物流合作伙伴。',
    },
    copyright: {
      en: '© 2026 HELP AND HAPPINESS WAREHOUSE AND LOGISTICS. All Rights Reserved.',
      zh: '© 2026 HELP AND HAPPINESS WAREHOUSE AND LOGISTICS. 保留所有权利。',
    },
  },
  seo_pages: {
    home: {
      title: {
        en: 'HELP AND HAPPINESS | China Warehousing & Global Logistics in Shanghai',
        zh: 'HELP AND HAPPINESS | 上海中国仓储与全球物流服务',
      },
      description: {
        en: 'Your Gateway to China Warehousing & Global Logistics. Own warehouse in Songjiang, Shanghai offering China warehouse services, transit warehouse, cargo consolidation, and distribution.',
        zh: '上海松江自营仓库，提供中国仓储服务、中国中转仓、货物集拼、库存管理与全球物流配送。',
      },
      h1: {
        en: 'Your Gateway to China Warehousing & Global Logistics',
        zh: '通往中国仓储与全球物流的门户',
      },
      keywords:
        'China Warehousing & Logistics, China Warehouse Services, China Overseas Warehouse, China Transit Warehouse, Asia Logistics Hub, Asia Cargo Consolidation Center, Shanghai Warehousing & Logistics, Shanghai Warehouse Services, Shanghai Warehousing & Distribution',
    },
    about: {
      title: {
        en: 'About Us | Shanghai Warehouse & Logistics Partner | HELP AND HAPPINESS',
        zh: '关于我们 | 上海仓储与物流合作伙伴 | HELP AND HAPPINESS',
      },
      description: {
        en: 'Learn about HELP AND HAPPINESS in Songjiang District, Shanghai — our own warehouse, mission, vision, core values, and China 3PL capabilities.',
        zh: '了解位于上海松江区的HELP AND HAPPINESS自营仓库、企业使命、愿景、核心价值观及专业仓储物流能力。',
      },
      h1: {
        en: 'Your Trusted Partner for Warehousing & Logistics in China',
        zh: '您值得信赖的中国仓储与物流合作伙伴',
      },
      keywords:
        'Shanghai Warehousing & Logistics, China 3PL Warehouse, China Storage Services, Shanghai Logistics Services',
    },
    services: {
      title: {
        en: 'Our Services | China Warehouse, Consolidation & Logistics | HELP AND HAPPINESS',
        zh: '核心服务 | 中国仓储、货物集拼与物流配送 | HELP AND HAPPINESS',
      },
      description: {
        en: 'Explore China Warehouse Services, China Transit Warehouse, Asia Cargo Consolidation Center, Inventory Management, and Logistics & Distribution in Shanghai.',
        zh: '探索我们的上海仓储、中国中转仓、亚洲集货中心、库存管理及国内国际物流配送服务。',
      },
      h1: {
        en: 'Reliable Warehouse & Logistics Solutions in Shanghai, China',
        zh: '上海专业仓储与全球物流解决方案',
      },
      keywords:
        'China Warehouse Services, China Cargo Consolidation, China Inventory Management, China Warehouse Fulfillment, China Supplier Consolidation, China Cross-Border Logistics',
    },
    caseStudies: {
      title: {
        en: 'Case Studies | Logistics & Warehousing Frameworks | HELP AND HAPPINESS',
        zh: '成功案例 | 仓储与物流解决方案框架 | HELP AND HAPPINESS',
      },
      description: {
        en: 'Explore how HELP AND HAPPINESS supports e-commerce logistics, international procurement, retail distribution, and cross-border trade from Shanghai.',
        zh: '了解HELP AND HAPPINESS如何通过上海仓储支持跨境电商、国际采购、零售分拨与国际贸易客户。',
      },
      h1: {
        en: 'Our Success Stories & Solution Frameworks',
        zh: '成功案例与解决方案框架',
      },
      keywords: 'China Logistics Solutions, China Cargo Consolidation, China Warehouse Fulfillment',
    },
    clients: {
      title: {
        en: 'Our Clients & Partners | HELP AND HAPPINESS Warehouse & Logistics',
        zh: '合作客户 | HELP AND HAPPINESS 仓储与物流',
      },
      description: {
        en: 'Business partnership approach and authorized client showcase of HELP AND HAPPINESS Warehouse and Logistics in Shanghai, China.',
        zh: '了解HELP AND HAPPINESS的客户合作理念与经正式授权展示的商业伙伴。',
      },
      h1: {
        en: 'Trusted by Our Business Partners',
        zh: '值得信赖的商业合作伙伴',
      },
      keywords: 'Shanghai Warehousing & Logistics, China 3PL Warehouse',
    },
    contact: {
      title: {
        en: 'Contact Us | Request a Warehouse or Logistics Quote | HELP AND HAPPINESS',
        zh: '联系我们 | 获取上海仓储与物流报价 | HELP AND HAPPINESS',
      },
      description: {
        en: 'Contact Justina Han and our Shanghai Songjiang warehouse team for warehousing, cargo consolidation, and logistics quotes. WhatsApp +86 18916909892.',
        zh: '联系上海松江仓储团队Justina Han获取仓储、集拼及物流定制报价。WhatsApp/电话：+86 18916909892。',
      },
      h1: {
        en: 'Contact Our Shanghai Warehousing & Logistics Team',
        zh: '联系我们的上海仓储与物流团队',
      },
      keywords: 'Shanghai Warehouse Services, China Warehousing & Logistics, Request Logistics Quote',
    },
  },
};

export const ensureDefaultSeedData = async () => {
  const [serviceCount, caseCount, clientCount, contentCount] = await Promise.all([
    Service.countDocuments(),
    CaseStudy.countDocuments(),
    Client.countDocuments(),
    WebsiteContent.countDocuments(),
  ]);

  if (serviceCount === 0) {
    await Service.insertMany(DEFAULT_SERVICES);
  }

  if (caseCount === 0) {
    await CaseStudy.insertMany(DEFAULT_CASE_STUDIES);
  }

  if (clientCount === 0) {
    await Client.insertMany(DEFAULT_CLIENTS);
  }

  if (contentCount === 0) {
    const entries = Object.entries(DEFAULT_CONTENT).map(([key, data]) => ({
      key,
      data,
    }));
    await WebsiteContent.insertMany(entries);
  }
};
