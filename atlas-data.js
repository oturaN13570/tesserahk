/* Atlas records. Positions are [latitude, longitude]. See ATLAS.md for editing. */
const atlasGroups = {
  mainland: {
    label: "Mainland Chinese", start: 1840, color: "#a3412c",
    records: [
      {id:"island-before-occupation", scope:"area", year:1840, title:"Before the colony", place:"Hong Kong Island", pos:[22.249,114.153], text:"Fishing families lived on boats in sheltered waters. Small villages and hamlets stood on Hong Kong Island. In 1840, Hong Kong Island was still under Qing rule. People were already crossing the waterways of the Pearl River estuary to work and trade.", source:"Hong Kong Yearbook · Early history", url:"https://www.yearbook.gov.hk/2005/en/21_03.htm"},
      {id:"possession-point", scope:"place", year:1841, title:"The landing at Possession Point", place:"Possession Point, Sheung Wan", pos:[22.2855,114.1476], text:"British forces occupied Hong Kong Island in January 1841. Today a park off Hollywood Road marks the old landing place. Reclamation has carried the waterfront away from it.", source:"Hong Kong Yearbook · Early history", url:"https://www.yearbook.gov.hk/2005/en/21_03.htm"},
      {id:"treaty-of-nanjing", scope:"area", year:1842, title:"A treaty changes the island’s status", place:"Hong Kong Island", pos:[22.261,114.166], text:"On 29 August, the Qing government signed the Treaty of Nanjing. It ceded Hong Kong Island to Britain. Kowloon, on the other shore of the harbour, remained under Qing rule.", source:"Hong Kong Yearbook · The early treaties", url:"https://www.yearbook.gov.hk/2021/en/pdf/E22.pdf#page=4"},
      {id:"boundary-street", scope:"place", year:1860, title:"A boundary across Kowloon", place:"Present-day Boundary Street, Kowloon", pos:[22.3273,114.1693], text:"The Convention of Peking ceded southern Kowloon and Stonecutters Island to Britain. The edge of the British territory followed what is now Boundary Street. Political boundaries could move even when the people who lived beside them stayed in place.", source:"Hong Kong Yearbook · Kowloon and the New Territories", url:"https://www.yearbook.gov.hk/2009/en/pdf/C21.pdf#page=6"},
      {id:"new-territories-lease", scope:"area", year:1898, title:"The New Territories lease", place:"New Territories · regional record", pos:[22.444,114.055], text:"Britain secured a 99-year lease covering land north of Kowloon to the Shenzhen River and outlying islands. This agreement brought another part of today’s Hong Kong under British administration.", source:"Hong Kong Yearbook · The New Territories lease", url:"https://www.yearbook.gov.hk/2009/en/pdf/C21.pdf#page=6"},
      {id:"harbour-of-refuge", scope:"area", year:1949, title:"A harbour of refuge", place:"Hong Kong · citywide record", pos:[22.303,114.164], text:"As civil war spread in mainland China, hundreds of thousands of people reached Hong Kong in 1949 and early 1950. Many came from Guangdong. Others arrived from Shanghai and other commercial centres. The territory’s estimated population reached 2.2 million by mid-1950.", source:"Hong Kong Yearbook · The post-war years", url:"https://www.yearbook.gov.hk/2004/en/21_07.htm"},
      {id:"shek-kip-mei", scope:"place", year:1954, title:"After the Shek Kip Mei fire", place:"Shek Kip Mei, Kowloon", pos:[22.3312,114.167], text:"A fire swept through the Shek Kip Mei settlement on Christmas Day 1953. The following year, eight six-storey resettlement blocks were completed for people who had lost their homes. The shape of this hillside neighbourhood tells part of the story of housing a growing post-war population.", source:"Hong Kong Housing Authority · Public housing development", url:"https://www.hkhagallery.gov.hk/en/development.html"},
      {id:"reached-base-rule", scope:"area", year:1974, title:"A border rule shaped by place", place:"Hong Kong–mainland boundary", pos:[22.527,114.114], text:"Under the rule introduced on 30 November, officials could allow an unauthorised mainland arrival to stay after reaching an urban area and contacting relatives. Officers sent people intercepted at the boundary back to the mainland. Where someone was found could determine whether a family stayed together.", source:"Immigration Department · Reached-base policy", url:"https://www.immd.gov.hk/publications/a_report_60/eng/109/"},
      {id:"reached-base-ends", scope:"area", year:1980, title:"The rule at the boundary changes", place:"Hong Kong–mainland boundary", pos:[22.527,114.114], text:"On 24 October, the government ended the reached-base policy. Reaching the urban areas no longer gave unauthorised arrivals from the mainland grounds to stay under that policy.", source:"Immigration Department · Reached-base policy", url:"https://www.immd.gov.hk/publications/a_report_60/eng/109/"},
      {id:"family-permits", scope:"area", year:1995, title:"Reuniting across the boundary", place:"Hong Kong · citywide policy", pos:[22.315,114.154], text:"In July, the daily quota for One-way Permits rose from 105 to 150. These permits allowed mainland residents to settle in Hong Kong, including spouses who had spent years apart. An administrative number could change the length of a family’s separation.", source:"Legislative Council · Family migration", url:"https://www.legco.gov.hk/yr02-03/english/hc/papers/shc0228-brief-a-e.pdf#page=63"},
      {id:"family-reunions", scope:"area", year:2023, title:"Counting family reunions", place:"Hong Kong · citywide record", pos:[22.311,114.176], text:"The Immigration Department’s 2023 report describes the One-way Permit scheme as a way for mainland residents to reunite with family in Hong Kong. A permit records an arrival. It can also mark the end of years of living in two places.", source:"Immigration Department · Annual Report 2023", url:"https://www.immd.gov.hk/publications/a_report_2023/en/chapter2.html"}
    ],
    routes:[
      {year:1949, name:"Guangdong", from:[23.13,113.26]},
      {year:1949, name:"Shanghai", from:[31.23,121.47]}
    ]
  },
  "south-asian": {
    label:"South Asians", start:1840, color:"#365a82",
    records:[
      {id:"canton-trade", scope:"area", year:1840, title:"Across the trading sea", place:"Canton, present-day Guangzhou", pos:[23.111,113.248], text:"Before Britain occupied Hong Kong Island, Parsi merchants from South Asia already traded at Canton. Their lives connected western India with the Pearl River. In 1840 the ports, empires and borders around those journeys looked different from the countries on a present-day map.", source:"Hong Kong University Press · The British community in Canton", url:"https://hkupress.hku.hk/image/catalog/pdf-preview/9789888390564.pdf"},
      {id:"police-recruitment", scope:"area", year:1861, title:"From Bombay to the police force", place:"Former Central Police Station", pos:[22.2818,114.1539], text:"Hong Kong’s colonial police began recruiting officers from British India in 1861. Early recruits came from Bombay, now Mumbai. The following year the force began recruiting Sikhs directly from Punjab. The uniforms preserved in the Police Museum include the turbans these officers wore.", source:"Hong Kong Police Museum · Indian officers’ uniform", url:"https://www.police.gov.hk/museum/qrpage/en/inner/42/3.html"},
      {
        id: "sikh-customs",
        scope: "area",
        year: 1875,
        title: "A turban in the police uniform",
        place: "Former Central Police Station, Hollywood Road",
        pos: [22.28153, 114.1541],
        text: "By 1875, a Sikh officer in Hong Kong could wear a turban in place of a police cap. Officers also had space to wash before prayer. These everyday arrangements tell us something that a recruitment list leaves out. Men who came from Punjab brought religious commitments with them, and the institutions employing them made room for those practices.",
        source: "Education Bureau · Sikh officers and religious practice",
        url: "https://www.edb.gov.hk/attachment/en/curriculum-development/kla/pshe/references-and-resources/history/Ethnic%20Groups_full_set_ENG.pdf#page=140",
        date: "1875",
        references: [["Police Museum · Indian officers’ uniform", "https://www.police.gov.hk/museum/qrpage/en/inner/42/3.html"]]
      },
      {id:"kowloon-masjid", scope:"place", year:1896, title:"A place to pray in Kowloon", place:"Former Whitfield Barracks, Tsim Sha Tsui", pos:[22.2985,114.1719], text:"Indian Muslim soldiers at Whitfield Barracks gained a place of worship in 1896. The site near today’s Kowloon Park became closely associated with Muslim life in the city. The Kowloon Mosque seen on Nathan Road today is a later building.", source:"Home Affairs Department · Kowloon Masjid and Islamic Centre", url:"https://www.gohk.gov.hk/en/spots/spot_detail.php?spot=The+Kowloon+Masjid+and+Islamic+Centre"},
      {
        id: "regiment-legacy",
        scope: "place",
        year: 1905,
        title: "The mosque outlasted the regiment",
        place: "Kowloon Mosque site, Nathan Road",
        pos: [22.2985, 114.1719],
        text: "By 1905 the Hong Kong Regiment, nicknamed the Swagger Regiment, had been disbanded for three years. A small metal badge in the National Army Museum carries its initials. A larger trace stood on Nathan Road. Soldiers of this British Indian Army unit, which arrived in 1892, had helped build the 1896 mosque for Muslim troops. Long after the regiment left, worship continued at the site.",
        source: "National Army Museum · Hong Kong Regiment badge",
        url: "https://collection.nam.ac.uk/detail.php?acc=2013-10-20-60-6"
      },
      {
        id: "importers",
        scope: "area",
        year: 1920,
        title: "From imports to silk shops",
        place: "Tsim Sha Tsui · trading district",
        pos: [22.297, 114.1732],
        text: "In 1921 Jehangir Ruttonjee took over management of his father’s importing firm. The Parsi family’s business was one thread in a wider commercial network. Sindhi merchants were building their own connections through silk shops and tailoring businesses in the 1920s and 1930s. A shop window in Hong Kong could bring together goods, credit and relatives from several ports.",
        source: "Heritage Office · The Ruttonjee family",
        url: "https://www.heritage.gov.hk/filemanager/heritage/en/content_225/Homi_Villa_Resource_Kit-Eng_R1.pdf#page=7",
        date: "1920s",
        references: [["Migration and Sindh Studies · Hong Kong traders", "https://sindh.hypotheses.org/files/2021/09/mifs-10-.pdf#page=8"]]
      },
      {
        id: "trading-networks",
        scope: "area",
        year: 1930,
        title: "Who appears in the trade figures?",
        place: "Central · territory-wide census",
        pos: [22.28395, 114.1547],
        text: "In 1931 the colonial census recorded 4,745 Indians in Hong Kong. A study of trading communities counts 1,294 people in commercial occupations. Look beyond the totals to a 1938 business directory. There, Mrs M. M. Lokoomall appears as the proprietor of Britannia Silk Store. Her name brings a woman running a business into a story often told about men.",
        source: "Cambridge · Indian commercial occupations, Table 1",
        url: "https://static.cambridge.org/content/id/urn%3Acambridge.org%3Aid%3Aarticle%3AS0026749X99003467/resource/name/S0026749X9900346Xa.pdf#page=4",
        date: "1930s",
        references: [["University of Bristol · Census totals", "https://research-information.bris.ac.uk/files/172923729/4501_R1.pdf#page=8"], ["Migration and Sindh Studies · Hong Kong traders", "https://sindh.hypotheses.org/files/2021/09/mifs-10-.pdf#page=8"]]
      },
      {
        id: "religious-landmarks",
        scope: "place",
        year: 1935,
        title: "Places that held a community together",
        place: "Khalsa Diwan Sikh Temple site, Wan Chai",
        pos: [22.27424, 114.17778],
        text: "Take a walk through Hong Kong as it stood in 1935. The Sikh community already had a gurdwara, a place of worship, on Queen’s Road East. The first temple here opened in 1901. Nearby in Happy Valley, the Parsi community had maintained a burial ground since 1852. Another Parsi contribution stood across the island. Merchant and philanthropist H. N. Mody helped fund the University of Hong Kong’s Main Building.",
        source: "Hong Kong Government · Religion and custom",
        url: "https://www.gov.hk/en/about/abouthk/factsheets/docs/religion.pdf#page=2",
        references: [["Conservancy Association · Parsi Cemetery", "https://cache.org.hk/blog/heritage100_100/"], ["HKU Libraries · Main Building", "https://digitalrepository.lib.hku.hk/catalog/s1784s36h"]]
      },
      {id:"gurkha-temples", scope:"area", year:1948, title:"Gurkha families and temple sites", place:"New Territories · regional record", pos:[22.431,114.089], text:"Gurkha units from Nepal began arriving in post-war Hong Kong in 1948. Camps in the New Territories later contained temples where soldiers and families worshipped. Researchers have documented the shrines, buildings and people who tended them.", source:"Research report · Remaining Gurkha temples in Hong Kong", url:"https://www.districtcouncils.gov.hk/north/doc/2020_2023/tc/dc_meetings_doc/19926/n_2021_054_ch_research_report_yam_tse.pdf"},
      {id:"fan-garden", scope:"place", year:1952, title:"A community in Fanling", place:"Fanling, New Territories", pos:[22.493,114.141], text:"Hong Kong’s police force recruited 150 officers from Pakistan in 1952. Many served in the New Territories. Children who grew up in the Fan Garden police quarters later recalled their school, the mosque and playing football together.", source:"Hong Kong Police · Interviews with Fan Garden families", url:"https://www.police.gov.hk/offbeat/1187/eng/9009.html"},
      {
        id: "sindhi-shops",
        scope: "area",
        year: 1965,
        title: "From measuring suits to running hotels",
        place: "Nathan Road, Tsim Sha Tsui",
        pos: [22.2963, 114.17242],
        text: "By 1965 a visitor could order a suit in Hong Kong and have it sent overseas. Sindhi families built businesses around those long-distance orders. The Harilelas took another step. Hari Harilela recalled how the family went from tailoring into hotels, starting with the Imperial on Nathan Road in the early 1960s. The same travellers who needed suits also needed somewhere to stay.",
        source: "Hong Kong General Chamber of Commerce · Hari Harilela",
        url: "https://www.chamber.org.hk/en/member-profile-detail/40",
        date: "1965",
        references: [["Migration and Sindh Studies · Hong Kong traders", "https://sindh.hypotheses.org/files/2021/09/mifs-10-.pdf#page=8"]]
      },
      {
        id: "gurkha-field-force",
        scope: "place",
        year: 1975,
        title: "A community beyond the barracks",
        place: "Former Victoria Barracks, Admiralty",
        pos: [22.277, 114.1626],
        text: "In 1975 a reorganisation brought the 51st Infantry Brigade and the 48th Gurkha Infantry Brigade together as the Gurkha Field Force. Victoria Barracks was one of the places where Gurkhas served. Across Hong Kong, families from Nepal also built lives around camps. Temple sites and family interviews preserve details of festivals and worship that a military timeline leaves out.",
        source: "North District Council · Gurkha temples and camps",
        url: "https://www.districtcouncils.gov.hk/north/doc/2020_2023/tc/dc_meetings_doc/19926/n_2021_054_ch_research_report_yam_tse.pdf#page=11"
      },
      {
        id: "lyemun",
        scope: "place",
        year: 1982,
        title: "A move to Lei Yue Mun",
        place: "Former Lyemun Barracks, Pak Sha Wan",
        pos: [22.2633, 114.239],
        text: "The history of Gurkhas in Hong Kong reaches the eastern end of Hong Kong Island. In 1982 the 2nd Battalion of the 7th Gurkha Rifles moved to Lyemun Barracks. The research team could date that move, but found no information about a temple there. A gap in a record leaves a question for the next researcher.",
        source: "North District Council · Gurkha temples and camps",
        url: "https://www.districtcouncils.gov.hk/north/doc/2020_2023/tc/dc_meetings_doc/19926/n_2021_054_ch_research_report_yam_tse.pdf#page=11"
      },
      {id:"tabarak-dar", scope:"area", year:1998, title:"A cricketer finds his team", place:"Hong Kong · sporting life", pos:[22.313,114.181], text:"Born in Pakistan, Tabarak Dar moved to Hong Kong with his parents. Cricket gave him a way to meet people and build a team. In 1998 he joined Hong Kong’s representative side. A decade later, he captained Hong Kong to its first ACC Trophy Elite title.", source:"LCSD · Interview with Tabarak Dar", url:"https://www2.lcsd.gov.hk/en/cscb/v29/p5.html"},
      {id:"census-identities", scope:"area", year:2021, title:"Who does a census count?", place:"Hong Kong · territory-wide census", pos:[22.319,114.166], text:"In the 2021 census, 42,569 residents identified as Indian, 29,701 as Nepalese and 24,385 as Pakistani. These are people’s reported ethnic identities. Some were born in Hong Kong, so counting residents by ethnicity answers a different question from counting arrivals.", source:"Home Affairs Department · Census demographics", url:"https://www.had.gov.hk/rru/english/info/demographics.htm"}
    ],
    routes:[
      {year:1861, name:"Mumbai (Bombay)", from:[19.08,72.88]},
      {year:1862, recordYear:1861, name:"Punjab", from:[31.63,74.87]},
      {year:1948, name:"Nepal", from:[27.72,85.32]},
      {year:1952, name:"Pakistan", from:[30.38,69.35]}
    ]
  },
  domestic: {
    label:"Domestic workers", start:1970, color:"#22685d",
    records:[
      {id:"before-the-policy", scope:"area", year:1970, date:"By 1970", title:"Domestic work before the new policy", place:"Hong Kong · timeline opening", pos:[22.281,114.165], text:"Filipino domestic workers were already living and working in Hong Kong before the 1970s. A later teaching collection puts their number at a few hundred. Their presence predates both the starting year of this atlas and a new recruitment policy.", source:"Education Bureau · The Filipina Maids in Hong Kong", url:"https://www.edb.gov.hk/attachment/en/curriculum-development/kla/pshe/references-and-resources/history/Ethnic%20Groups_full_set_ENG.pdf#page=143"},
      {id:"recruitment-policy", scope:"area", year:1973, title:"Recruitment becomes government policy", place:"Hong Kong · territory-wide policy", pos:[22.286,114.15], text:"In 1973, Hong Kong introduced a policy to admit domestic workers from overseas because households faced a shortage of live-in help. In 1974 the Philippines adopted an overseas employment programme. Decisions on either side of the sea shaped the choices open to families.", source:"Legislative Council Research Office · Foreign domestic helpers and care duties", url:"https://www.legco.gov.hk/research-publications/english/1617rb04-foreign-domestic-helpers-and-evolving-care-duties-in-hong-kong-20170720-e.pdf#page=2"},
      {
        id: "statue-square",
        scope: "area",
        year: 1975,
        title: "Meet me by the statue",
        place: "Around Statue Square, Central",
        pos: [22.28146, 114.15987],
        text: "After the 1973 oil crisis, the Marcos government in the Philippines promoted work overseas. By 1975 Hong Kong counted 1,097 Filipina domestic workers. Many early employers were expatriate families. Where could people working in separate homes find one another on a day off? In later interviews, workers remembered using the bronze statue of Sir Thomas Jackson as a meeting point. The pin marks the area. The interviews do not date the first gathering.",
        source: "Ozeki · Table 1, Immigration Department figures",
        url: "https://kyoto-seas.org/pdf/34/4/340405.pdf#page=2",
        references: [["Oral histories · Sunday meeting places", "https://doi.org/10.1080/02614367.2026.2620796"], ["University of the Philippines · Overseas employment", "https://cids.up.edu.ph/wp-content/uploads/2022/03/The-Philippine-Overseas-Employment-Program-vol.4-no.2-July-Dec-2000-3.pdf#page=7"]]
      },
      {
        id: "post-office",
        scope: "area",
        year: 1977,
        title: "Finding neighbours from home",
        place: "Around the General Post Office, Central",
        pos: [22.28347, 114.15941],
        text: "The number of Filipina domestic workers rose from 2,916 in 1977 to 8,242 in 1979. Arriving in a city of strangers, how would you find someone who spoke your language? Workers from Abra, a province in the Philippines, later described meeting behind the General Post Office. A landmark could stand in for an address shared by friends.",
        source: "Ozeki · Table 1, Immigration Department figures",
        url: "https://kyoto-seas.org/pdf/34/4/340405.pdf#page=2",
        references: [["Oral histories · Sunday meeting places", "https://doi.org/10.1080/02614367.2026.2620796"]]
      },
      {id:"holy-carpenter-church", scope:"place", year:1981, title:"A door opens in Hung Hom", place:"Holy Carpenter Church, Hung Hom", pos:[22.3097,114.1868], text:"The Mission for Filipino Migrant Workers began in 1981. Based first at Holy Carpenter Church in Hung Hom, it later moved to St John’s Cathedral in Central. Migrants could seek practical assistance and meet others facing similar problems.", source:"Mission for Migrant Workers · Its history", url:"https://www.migrants.net/history"},
      {
        id: "world-wide-house",
        scope: "place",
        year: 1982,
        title: "An errand and a taste of home",
        place: "World Wide House and World Wide Lane, Central",
        pos: [22.28257, 114.15779],
        text: "By 1982 Hong Kong households employed 20,120 Filipina domestic workers. The figure reached 22,989 in 1984. As more local families hired help, businesses serving workers grew in Central. Later fieldwork describes a Sunday circuit around World Wide House, where a worker could send money home, pick up food and catch up with friends in one trip.",
        source: "Ozeki · Table 1, Immigration Department figures",
        url: "https://kyoto-seas.org/pdf/34/4/340405.pdf#page=2",
        references: [["Fieldwork · Shops and walkways in Central", "https://opus.lib.uts.edu.au/bitstream/10453/125640/7/02whole.pdf#page=142"]]
      },
      {
        id: "pastoral-centre",
        scope: "place",
        year: 1985,
        title: "A centre takes shape",
        place: "Grand Building, 15–18 Connaught Road Central · present address",
        pos: [22.28306, 114.15765],
        text: "The number of Filipina domestic workers grew from 24,955 in 1985 to 34,433 in 1987. In November 1986 Bishop John Baptist Wu formed a committee to support Filipino migrants. On 4 January 1987 the Diocesan Pastoral Centre for Filipinos opened. A community that often met outdoors now had a centre dedicated to its pastoral needs.",
        source: "Diocesan Pastoral Centre · Founding history",
        url: "https://www.dpcfhongkong.com/aboutus",
        date: "1985–87",
        references: [["Ozeki · Table 1, Immigration Department figures", "https://kyoto-seas.org/pdf/34/4/340405.pdf#page=2"], ["Centre · Current address", "https://www.dpcfhongkong.com/address"]]
      },
      {
        id: "central-walkways",
        scope: "area",
        year: 1988,
        title: "A Sunday above the street",
        place: "Central footbridges near the post office",
        pos: [22.28386, 114.15861],
        text: "On Sundays, a covered footbridge could become a place to sit with friends for hours. For many Filipina workers, the day also included a visit to St Joseph’s Church near Central. Hong Kong counted 41,700 Filipina domestic workers in 1988 and 52,863 in 1989. Later accounts of Central’s walkways show how people made room for one another well beyond Statue Square.",
        source: "Ozeki · Table 1, Immigration Department figures",
        url: "https://kyoto-seas.org/pdf/34/4/340405.pdf#page=2",
        references: [["Fieldwork · Shops and walkways in Central", "https://opus.lib.uts.edu.au/bitstream/10453/125640/7/02whole.pdf#page=142"], ["St Joseph’s Church · Parish history", "https://www.stjosephs.hk/en/our_history.asp"]]
      },
      {id:"luzon-relief", scope:"area", year:1990, title:"Organising across the sea", place:"Hong Kong and Luzon", pos:[16.05,120.61], text:"After an earthquake hit Luzon in the Philippines, Filipino migrants in Hong Kong organised relief. The Mission for Migrant Workers describes how they gathered support through Operation Saklolo. Care could travel in both directions across the sea.", source:"Mission for Migrant Workers · Its history", url:"https://www.migrants.net/history"},
      {
        id: "working-households",
        scope: "area",
        year: 1991,
        title: "Who hired domestic workers?",
        place: "Hong Kong households · representative location",
        pos: [22.3185, 114.1787],
        text: "When two adults leave home for work, who looks after the children? A 1991 study of Filipina domestic workers found that half of their employers’ households had two earners. Most employers lived in middle- or upper-income nuclear families. Domestic workers had become part of the daily routines of many local families, even though the work took place out of public view.",
        source: "Ozeki · 1991 employer survey, p. 682",
        url: "https://kyoto-seas.org/pdf/34/4/340405.pdf#page=7"
      },
      {
        id: "bayanihan",
        scope: "place",
        year: 1994,
        title: "A school becomes a meeting place",
        place: "Bayanihan Centre, 55 Victoria Road, Kennedy Town",
        pos: [22.28161, 114.12295],
        text: "In 1994 the government leased a former school to the Hong Kong Bayanihan Trust for a centre where domestic workers could gather and learn on rest days. For contracts verified from 1 September, the monthly minimum rose from HK$3,500 to HK$3,750, an increase of 7.1%. Hong Kong counted about 121,000 Filipina domestic workers that year.",
        source: "Home Affairs Department · Bayanihan Centre",
        url: "https://www.had.gov.hk/en/public_services/overseas_domestic_helpers_centre.htm",
        references: [["Philippine employment circular · September wage", "https://elibrary.judiciary.gov.ph/thebookshelf/showdocs/10/74594"], ["Ozeki · Table 1, Immigration Department figures", "https://kyoto-seas.org/pdf/34/4/340405.pdf#page=2"]]
      },
      {id:"workers-coalition", scope:"area", year:1996, title:"Workers build a coalition", place:"Hong Kong · citywide organising", pos:[22.2805,114.1595], text:"Migrant groups formed the Asian Migrants Coordinating Body with support from the Mission for Migrant Workers. Associations and unions could campaign together across national backgrounds on issues affecting domestic workers.", source:"Mission for Migrant Workers · Its history", url:"https://www.migrants.net/history"},
      {
        id: "financial-crisis",
        scope: "area",
        year: 1997,
        title: "A pay packet in a financial crisis",
        place: "Chater Road, Central · citywide figures",
        pos: [22.2811, 114.1613],
        text: "As Hong Kong marked the handover in 1997, the Asian financial crisis spread across the region. The number of foreign domestic workers in the city still rose from 170,971 at the end of 1997 to 180,604 a year later. In February 1999 the minimum monthly wage for new contracts fell from HK$3,860 to HK$3,670. For a worker sending money home, a new contract could change two households’ budgets.",
        source: "Hong Kong Yearbook · Domestic helpers in 1998",
        url: "https://www.yearbook.gov.hk/1998/ewww/07/0716/middle-middle.htm",
        date: "1997–99",
        references: [["Hong Kong Government · 1999 wage decision", "https://www.info.gov.hk/gia/general/199902/02/0202078.htm"]]
      },
      {
        id: "two-week-rule",
        scope: "area",
        year: 2001,
        title: "The two-week rule",
        place: "Chater Road, Central · citywide policy",
        pos: [22.28183, 114.15859],
        text: "What if leaving a job also started a countdown to leaving Hong Kong? Under the rule described in a 2002 submission to the United Nations, a dismissed worker generally had two weeks or until their visa expired, whichever came first. The submission cited a 2001 study reporting verbal and physical abuse among Indonesian, Thai and Filipino workers at rates of 33%, 26% and 22% respectively. The submission also reported that even seven years in domestic service did not qualify workers for permanent residence.",
        source: "Asian Legal Resource Centre · UN submission E/CN.4/2002/NGO/84",
        url: "https://alrc.asia/foreign-domestic-workers-in-hong-kong-sar/",
        date: "2001–02"
      },
      {
        id: "march-against-cuts",
        scope: "area",
        year: 2003,
        title: "Taking the wage debate to the streets",
        place: "Central · representative location",
        pos: [22.2803, 114.1638],
        text: "Two years after migrant groups published their findings, workers gathered in person to oppose a pay cut and a levy on employers. The Mission for Migrant Workers recalls 12,000 people marching in 2003. Compare that public demonstration with the private decision a worker faced under the two-week rule. The pin marks the area. The march route is uncertain.",
        source: "Mission for Migrant Workers · History",
        url: "https://www.migrants.net/history"
      },
      {id:"migration-links", scope:"area", year:2004, title:"Two large migration links", place:"Hong Kong · territory-wide count", pos:[22.291,114.18], text:"The Labour Department reported that about 55 percent of foreign domestic helpers came from the Philippines and 41 percent from Indonesia. The figures count workers at a particular time. A route on this atlas stands for a connection shared by many different journeys.", source:"Labour Department · Annual Report 2004", url:"https://www.labour.gov.hk/eng/public/iprd/2004/home/annualreport_5.html"},
      {
        id: "erwiana",
        scope: "place",
        year: 2015,
        title: "From a household to public debate",
        place: "St John’s Cathedral, Central · Mission offices",
        pos: [22.27863, 114.15981],
        text: "In 2015 the case of Erwiana Sulistyaningsih, an Indonesian domestic worker who experienced abuse in her employer’s home, drew public attention to working conditions inside private households. The Mission for Migrant Workers recalls journalists and researchers seeking it out. That year the Mission, HER Fund and the Hong Kong Council of Churches prepared a shared prayer for migrants. A prayer gathering followed on 18 December. This pin marks the Mission’s offices.",
        source: "Mission for Migrant Workers · History",
        url: "https://www.migrants.net/history"
      },
      {id:"everyday-care", scope:"area", year:2024, title:"The scale of everyday care", place:"Hong Kong · territory-wide count", pos:[22.299,114.161], text:"In December 2024, Hong Kong counted 367,971 foreign domestic helpers. Filipino workers made up about 55 percent and Indonesian workers about 42 percent. The citywide total brings into view work that usually takes place behind individual household doors.", source:"Hong Kong Yearbook 2024 · Labour and welfare", url:"https://www.yearbook.gov.hk/2024/en/pdf/E14.pdf"}
    ],
    routes:[
      {year:1970, name:"Philippines", from:[14.6,120.98]},
      {year:2004, name:"Indonesia", from:[-6.21,106.85]}
    ]
  }
};
