// One record per edition. Use YYYY-MM when the exact day is pending. Text pairs are [Korean, English].
const dlyEventData = {
  checked: "2026-12-16",
  sponsorshipChecked: "2026-12-17",
  events: [
    {
      start: "2027-01-23",
      region: "us",
      kind: "vendor",
      name: "VALD Practitioner’s Summit · Collegiate High Performance",
      place: ["게인즈빌, 플로리다", "Gainesville, FL"],
      program: ["미국 대학 1부 선수의 시즌 중 ForceDecks 모니터링과 기능검사·선수 자가보고를 활용한 복귀 판단.", "In-season ForceDecks monitoring in Division I and return-to-sport decisions using functional tests and athlete reports."],
      question: ["측정값은 회복됐는데 선수가 불편하다면, 오늘 훈련 범위는 누가 정하나요?", "When testing looks good but the athlete reports discomfort, who sets today’s limit?"],
      sponsorship: {
        type: "unknown",
        details: ["VALD의 대학 스포츠 퍼포먼스 세미나 참가 안내만 확인했습니다.", "VALD lists attendee registration for the collegiate performance summit. External sponsorship terms are unverified."]
      },
      url: "https://www.eventbrite.com/e/practitioners-summit-collegiate-high-performance-tickets-2005158343583"
    },
    {
      start: "2027-01-24",
      region: "us",
      kind: "team",
      name: "Duke Sports Performance Winter Clinic",
      place: ["더럼, 노스캐롤라이나", "Durham, NC"],
      program: ["듀크대 Blue Devil Tower에서 퍼포먼스 강연 8개와 교류 시간. 조기 등록은 2026년 12월 31일까지.", "Eight talks and networking at Duke’s Blue Devil Tower. Early registration ends December 31, 2026."],
      question: ["대학팀 코치는 훈련 전 어느 기록에서 선수별 참여 제한을 확인하나요?", "Where do college coaches check each player’s restrictions before practice?"],
      sponsorship: {
        type: "record",
        details: ["Duke가 클리닉 파트너 로고를 공개했습니다. 신규 후원 신청 조건은 미확인입니다.", "Duke displays clinic partner logos. Terms for new sponsors are unverified."]
      },
      url: "https://dukesportsperformance.squarespace.com/the-clinic"
    },
    {
      start: "2027-01-30",
      region: "ca",
      kind: "conference",
      name: "CASEM Soccer Sport Medicine Symposium",
      place: ["캐나다 다트머스 · Sandman Signature", "Dartmouth, NS, Canada · Sandman Signature"],
      program: ["프로축구팀 원더러스의 직군별 스포츠 복귀 협업과 위성측위(GNSS) 데이터를 활용한 훈련량·강도 조절 세션.", "Sessions cover the Wanderers’ multidisciplinary return-to-play process and how teams use GNSS data to adjust training volume and intensity."],
      question: ["의료진과 코치가 복귀 단계에 합의한 뒤, 실제 훈련량이 계획과 달랐던 이유를 어디에 남기나요?", "Once staff agree on a return stage, where do they record why the actual workload differed from the plan?"],
      sponsorship: {
        type: "unknown",
        details: ["프로그램에 점심 심포지엄이 있습니다. 외부 후원 가능 여부는 미확인입니다.", "The program lists a lunch symposium. External sponsorship of that session is unverified."]
      },
      url: "https://www.casem-acmse.org/events/soccer/"
    },
    {
      start: "2027-02-04",
      region: "us",
      kind: "conference",
      end: "2027-02-06",
      name: "APTA Combined Sections Meeting",
      place: ["필라델피아, 펜실베이니아", "Philadelphia, PA"],
      program: ["미국물리치료협회 통합 학술대회. 펜실베이니아 컨벤션센터에서 개최.", "American Physical Therapy Association meeting at the Pennsylvania Convention Center."],
      question: ["물리치료사가 팀 트레이너에게 마지막으로 넘기는 검사 결과는 무엇인가요?", "Which test results does the physical therapist hand off to the team’s athletic trainer?"],
      sponsorship: {
        type: "both",
        details: ["전시 계약업체만 후원할 수 있습니다. 개막 리셉션 지원 패키지에 입장권 50장과 테이블 1개가 포함됩니다.", "Only contracted exhibitors may sponsor. The opening reception support package includes 50 tickets and a table."],
        fee: ["리셉션 후원 US$5,000. 10×10피트 일반 부스 US$3,150 별도.", "Reception support US$5,000. Standard 10×10 ft booth US$3,150 extra."],
        url: "https://s36.a2zinc.net/clients/AFCo/APTA2027/Public/Sponsorshipgallery.aspx",
        extra: { url: "https://www.afassanoco.com/csm/", label: ["전시 요금", "Booth rates"] }
      },
      url: "https://csm.apta.org/"
    },
    {
      start: "2027-02-05",
      region: "au",
      kind: "conference",
      end: "2027-02-06",
      name: "The Sports MAP · Fast Track the Injured Runner",
      place: ["호주 멜버른 · Lakeside Stadium", "Melbourne, Australia · Lakeside Stadium"],
      program: ["달리기 복귀 준비도 평가와 훈련 처방, 아킬레스건 부하 실습. 참가자는 개인·전문직 배상책임보험 조건 확인 필요.", "Return-to-run assessments, running prescriptions and a practical session on Achilles tendon loading. Check personal and professional liability insurance requirements."],
      question: ["달리기를 허용한 검사 결과와 선수가 실제로 뛴 거리를 어디서 함께 보나요?", "Where can staff compare the assessment that cleared a runner with the distance they actually ran?"],
      sponsorship: {
        type: "record",
        details: ["공식 후원사에 Iron Edge, REFR, Club Warehouse, Bared가 올라 있습니다. 추가 모집 조건은 미확인입니다.", "The event lists Iron Edge, REFR, Club Warehouse and Bared as sponsors. Terms for additional sponsors are unverified."]
      },
      url: "https://sportsmap.com.au/product/fast-track-the-injured-runner-2027/"
    },
    {
      start: "2027-02-14",
      region: "us",
      kind: "vendor",
      end: "2027-02-16",
      name: ["Catapult × AFCA · 전시 부스 1415", "Catapult at AFCA · Booth 1415"],
      place: ["인디애나폴리스, 인디애나", "Indianapolis, IN"],
      program: ["미식축구 코치 컨벤션에 전시사로 참가. Vector와 Perch를 소개하는 부스에서 상담 가능.", "Catapult is an exhibitor at the football coaches’ convention. Staff will present Vector and Perch at the booth."],
      question: ["GPS로 본 실제 부하와 계획의 차이를 다음 훈련 전에 누가 설명하나요?", "Who explains the gap between planned load and GPS data before the next session?"],
      sponsorship: {
        type: "both",
        details: ["AFCA에 제품 소개, 부스 우선 배정, 온라인 홍보를 문의할 수 있습니다. Catapult의 1415번 부스와 별개입니다.", "Ask AFCA about product showcases, priority booth placement and digital promotion. Catapult’s booth 1415 is separate."],
        fee: ["AFCA에 견적 문의", "Request a quote from AFCA"],
        extra: { url: "https://www.afca.com/become-a-partner/", label: ["제휴 문의", "Partnership inquiry"] },
        url: "https://convention.afca.com/exhibit-convention/"
      },
      url: "https://www.catapult.com/afca"
    },
    {
      start: "2027-02-15",
      region: "us",
      kind: "team",
      name: "Oklahoma State · NW Oklahoma Sports Performance Clinic",
      place: ["이니드, 오클라호마", "Enid, OK"],
      program: ["코치와 트레이너 대상 부상 예방 및 근력·체력 훈련 클리닉. 세부 장소와 등록 안내는 추후 공지.", "An OSU clinic for coaches and trainers on injury prevention and conditioning. Venue and registration details pending."],
      question: ["현장에서 선수가 일부 훈련만 마치면 누가 그 내용을 기록하나요?", "Who records what an athlete actually completed during a modified practice?"],
      sponsorship: {
        type: "unknown",
        details: ["오클라호마 코치협회가 이 클리닉의 참가 일정을 안내합니다. 별도 후원·전시 모집은 미확인입니다.", "The Oklahoma Coaches Association lists the clinic. Sponsorship and exhibit terms for this clinic are unverified."]
      },
      url: "https://www.oklahomacoaches.org/osu-hpnri/"
    },
    {
      start: "2027-03-13",
      region: "us",
      kind: "team",
      end: "2027-03-14",
      name: "University of Washington · Sports & MSK Medicine Symposium",
      place: ["시애틀 · UW Tower", "Seattle, WA · UW Tower"],
      program: ["의사·물리치료사·트레이너가 선수의 척추 손상, 시즌 중 통증 관리와 경기력 회복을 다룹니다.", "Physicians, physical therapists and athletic trainers discuss spine injuries, in-season pain and return to performance."],
      question: ["통증이 달라져 훈련을 줄인 날, 그 이유를 다음 코치에게 어떻게 남기나요?", "How does the next coach learn why a session was cut short after a change in pain?"],
      sponsorship: {
        type: "unknown",
        details: ["워싱턴대의 교육 과정 안내에서 이번 심포지엄의 후원·전시 조건은 확인되지 않았습니다.", "The University of Washington course listing does not specify sponsorship or exhibit terms for this symposium."]
      },
      url: "https://uw.cloud-cme.com/course/courseoverview?EID=19274&P=0"
    },
    {
      start: "2027-03-26",
      region: "uk",
      kind: "conference",
      end: "2027-03-28",
      name: "Sportsmith · Rehabilitation & Injury Prevention, London",
      place: ["런던 · 토트넘 홋스퍼 스타디움", "London · Tottenham Hotspur Stadium"],
      program: ["스포츠 손상 예방과 재활, 경기력 회복을 다루는 컨퍼런스와 현장 워크숍.", "Conference and hands-on workshops on injury prevention, rehabilitation and return to performance."],
      question: ["재활팀에서 퍼포먼스팀으로 넘어갈 때 두 팀이 함께 보는 지표는 무엇인가요?", "Which measures do rehab and performance staff review together at handoff?"],
      sponsorship: {
        type: "both",
        details: ["런던 행사 FAQ에서 후원·전시 패키지를 안내합니다. 점심시간에 전시 쇼케이스가 있습니다.", "The London FAQ offers sponsorship and exhibit packages. The schedule includes a lunchtime exhibitor showcase."],
        fee: ["Sportsmith에 견적 문의", "Request a quote from Sportsmith"],
        url: "https://www.sportsmith.co/events/sportsmith-rehabilitation-and-injury-prevention-conference-london/"
      },
      url: "https://www.sportsmith.co/events/"
    },
    {
      start: "2027-04",
      region: "us",
      kind: "conference",
      name: "Basketball Performance Collective (BPC) 2027",
      place: ["콜럼버스, 오하이오", "Columbus, OH"],
      program: ["여자 대학농구 파이널포 주말에 맞춰 개최 예정. 4월 2–4일은 경기 일정이며 BPC 행사일·장소·등록은 미정.", "Planned around the women’s Final Four. April 2–4 are tournament dates. The BPC date, venue and registration are pending."],
      question: ["농구팀 의료진과 퍼포먼스 코치가 출전 가능 여부를 어떻게 합의하나요?", "How do basketball medical and performance staff agree on player availability?"],
      sponsorship: {
        type: "both",
        details: ["농구 퍼포먼스 클리닉의 후원사와 전시업체 문의를 받습니다. 2027년 세부 혜택은 미정입니다.", "BPC accepts sponsorship and vendor inquiries for its basketball clinic. The 2027 benefits are pending."],
        fee: ["BPC에 견적 문의", "Request a quote from BPC"],
        extra: { url: "https://basketballperformancecollective.com/contact-us/", label: ["문의 양식", "Inquiry form"] }
      },
      url: "https://basketballperformancecollective.com/events/2027/"
    },
    {
      start: "2027-04-01",
      region: "us",
      kind: "conference",
      end: "2027-04-05",
      name: "NABC Convention",
      place: ["디트로이트 · Huntington Place", "Detroit, MI · Huntington Place"],
      program: ["남자 대학농구 파이널포 기간에 열리는 농구 코치 컨벤션과 코칭 클리닉.", "Basketball coaches’ convention and coaching clinics during the men’s Final Four."],
      question: ["감독은 연습 직전에 어떤 한 줄을 보고 선수의 드릴 참여 여부를 정하나요?", "What does a head coach need to know just before practice to include a player in a drill?"],
      sponsorship: {
        type: "exhibit",
        details: ["NABC Marketplace 부스에 전시 패스 4장, 기본 Wi-Fi, 카펫, 업체 명단 등재가 포함됩니다.", "A Marketplace booth includes four exhibitor passes, basic Wi-Fi, carpet and a directory listing."],
        fee: ["10×10피트 부스 US$1,600", "US$1,600 per 10×10 ft booth"],
        url: "https://nabc.com/convention/marketplace_index/"
      },
      url: "https://nabc.com/convention/"
    },
    {
      start: "2027-05-03",
      region: "us",
      kind: "conference",
      end: "2027-05-05",
      name: "CSCCa National Conference",
      place: ["밀워키, 위스콘신", "Milwaukee, WI"],
      program: ["미국 대학 근력·체력 코치 협회의 연례 행사. 참가 등록 안내 공개.", "Annual conference for collegiate strength and conditioning coaches. Attendee registration information is available."],
      question: ["대학 체력 코치는 재활팀의 제한 사항을 웨이트 프로그램에 어떻게 옮기나요?", "How do collegiate strength coaches translate rehab restrictions into a lifting plan?"],
      sponsorship: {
        type: "exhibit",
        details: ["2027년 전시 부스를 신청할 수 있습니다. 협회의 Gold·Platinum 후원은 별도 문의이며 부스 우선 선택과 이메일 홍보가 포함됩니다.", "The 2027 exhibit hall offers booths. Separate association-wide Gold and Platinum sponsorships include priority booth selection and email promotion."],
        fee: ["10×10피트 부스 US$1,325. 우대 위치 US$200 추가.", "US$1,325 per 10×10 ft booth. Premium location adds US$200."],
        extra: { url: "https://www.cscca.org/content.aspx?club_id=408309&module_id=611962&page_id=22", label: ["협회 후원", "Association sponsors"] },
        url: "https://www.cscca.org/content.aspx?club_id=408309&module_id=642925&page_id=22"
      },
      url: "https://www.cscca.org/content.aspx?club_id=408309&module_id=611899&page_id=22",
      programUrl: "https://www.cscca.org/content.aspx?club_id=408309&module_id=642925&page_id=22"
    },
    {
      start: "2027-05-11",
      region: "ca",
      kind: "conference",
      end: "2027-05-13",
      name: "SPIN Summit · Canadian Sport Institute Ontario",
      place: ["캐나다 나이아가라, 온타리오", "Niagara, ON, Canada"],
      program: ["응용 스포츠과학·스포츠의학·기술 분야의 실무자 모임. 주요 주제에 건강과 경기력 회복이 포함됩니다.", "A meeting for applied sport science, sports medicine and technology practitioners. Focus areas include return to health and performance."],
      question: ["의학적으로 복귀한 뒤 경기력이 회복될 때까지 누가 어떤 지표를 추적하나요?", "After medical clearance, who tracks progress back to performance and which measures do they use?"],
      sponsorship: {
        type: "unknown",
        details: ["SPIN Summit 참가 등록 안내만 확인했습니다. 2027년 후원·전시 패키지는 미확인입니다.", "The summit lists attendee registration. Sponsorship and exhibit packages for 2027 are unverified."]
      },
      url: "https://csiontario.ca/events/spin-summit-2027/"
    },
    {
      start: "2027-05-13",
      region: "us",
      kind: "conference",
      end: "2027-05-15",
      name: "College Athletic Trainers’ Society · Spring Symposium",
      place: ["미국 · 장소 미정", "US · Venue pending"],
      program: ["대학 선수 트레이너 대상. 평가·재활 사례와 실습 발표를 모집 중이며 세부 프로그램은 미정.", "The society is inviting college athletic trainers to submit cases and demonstrations on evaluation and rehab. Program pending."],
      question: ["원정에 다른 트레이너가 동행하면 복귀 계획을 어디서 이어받나요?", "How does a traveling athletic trainer pick up a return plan from another staff member?"],
      sponsorship: {
        type: "exhibit",
        details: ["신규 전시업체는 빈자리가 있을 때 초청합니다. 2월에 심사하고 3월 1일까지 초청장을 보냅니다.", "New exhibitors are considered if space opens. Applications are reviewed in February and invitations sent by March 1."],
        deadline: ["신규 전시 신청 2027-01-31", "New exhibitor application by 2027-01-31"],
        url: "https://www.collegeathletictrainer.org/new_exhibitor_application"
      },
      url: "https://www.collegeathletictrainer.org/spring-symposium-pre-conference-info"
    },
    {
      start: "2027-06",
      region: "us",
      kind: "conference",
      name: "Sportsmith · Rehabilitation & Injury Prevention, Los Angeles",
      place: ["로스앤젤레스 · Intuit Dome", "Los Angeles · Intuit Dome"],
      program: ["재활·부상 예방 컨퍼런스. 6월 개최와 장소 공개. 정확한 날짜는 미정.", "Rehabilitation and injury prevention conference. June and the venue are listed. Exact dates pending."],
      question: ["개별 재활에서 팀 훈련으로 넘어가는 날에는 어떤 검사를 다시 하나요?", "Which tests are repeated when a player moves from individual rehab to team practice?"],
      sponsorship: {
        type: "unknown",
        details: ["로스앤젤레스 행사는 6월 개최 예고만 확인했습니다. 이 회차의 후원 조건은 미확인입니다.", "Sportsmith lists the Los Angeles event for June. Sponsorship terms for this edition are unverified."]
      },
      url: "https://www.sportsmith.co/events/"
    },
    {
      start: "2027-06-01",
      region: "us",
      kind: "conference",
      end: "2027-06-04",
      name: "ACSM Annual Meeting",
      place: ["인디애나폴리스, 인디애나", "Indianapolis, IN"],
      program: ["미국스포츠의학회 연례 학술대회. 운동과 경기력, 예방을 다루며 인디애나 컨벤션센터에서 개최.", "American College of Sports Medicine meeting on play, performance and prevention at the Indiana Convention Center."],
      question: ["연구에서 검증한 검사 중 실제 팀이 매주 반복할 수 있는 것은 무엇인가요?", "Which research tests can a team realistically repeat every week?"],
      sponsorship: {
        type: "both",
        details: ["세션과 커피 휴식을 후원할 수 있습니다. Solutions Showcase는 제품 시연 공간, 영상·음향 장비와 앱 홍보를 제공합니다.", "Session and coffee break sponsorships are listed. Solutions Showcase includes live demo space, audiovisual equipment and app promotion."],
        fee: ["세션 또는 커피 휴식 각 US$5,000. 데모 US$7,500. 일반 부스 조기 US$1,785, 이후 US$1,890.", "US$5,000 per session or coffee break. Demo US$7,500. Standard booth US$1,785 early, then US$1,890."],
        deadline: ["부스 조기 요금 2027-04-30까지. 후원 마감 미확인.", "Early booth rate through 2027-04-30. Sponsorship deadline unverified."],
        url: "https://acsm.org/events-general/annual-meeting/exhibit-sponsor/"
      },
      url: "https://acsm.org/events-general/annual-meeting/"
    },
    {
      start: "2027-06-11",
      region: "uk",
      kind: "conference",
      name: "IUSCA International Conference on Strength and Conditioning",
      place: ["영국 리즈 · 리즈베켓대", "Leeds, UK · Leeds Beckett University"],
      program: ["리즈베켓대 카네기 스포츠스쿨에서 열리는 근력·체력 훈련 학회. 연사와 세부 프로그램, 조기 등록은 추후 공지.", "Hosted at the Carnegie School of Sport. Speakers, the session schedule and early registration details are pending."],
      question: ["대학팀에서 체력 코치와 재활 담당자가 한 선수의 훈련 계획을 어떻게 함께 수정하나요?", "How do strength and rehab staff at a university update a player’s training plan together?"],
      sponsorship: {
        type: "sponsor",
        details: ["IUSCA가 리즈 행사에서 여러 후원 패키지를 제공합니다. 등급별 혜택은 주최 측에 문의할 수 있습니다.", "IUSCA offers several sponsorship packages for its Leeds conference. Contact the organizer for benefits by tier."],
        fee: ["IUSCA에 견적 문의", "Request a quote from IUSCA"],
        url: "https://www.iusca.org/conference"
      },
      url: "https://www.iusca.org/post/date-announced-for-the-iusca-international-conference-on-strength-and-conditioning-2027"
    },
    {
      start: "2027-06-15",
      region: "us",
      kind: "conference",
      end: "2027-06-20",
      name: "PHATS/SPHEM 2027 Hockey Summit",
      place: ["피닉스, 애리조나 · JW 메리어트 데저트 리지", "Phoenix, AZ · JW Marriott Desert Ridge"],
      program: ["프로하키 선수 트레이너·장비 관리자·근력·체력 코치가 참여하는 교육 세션, 업무 회의와 전시회.", "Educational sessions, business meetings and an exhibition for professional hockey athletic trainers, equipment managers and strength and conditioning coaches."],
      question: ["무접촉 훈련에서 일반 팀 훈련으로 넘어갈 때, 어떤 검사 결과와 빙상 관찰을 함께 보나요?", "Which test results and on-ice observations do staff review when moving a player from non-contact work to regular team practice?"],
      sponsorship: {
        type: "both",
        details: ["커피 휴식 후원과 PHATS 트레이너 대상 점심 발표 15분을 제공합니다. 전시 부스에는 출입증 2장이 포함됩니다.", "Options include a coffee break and a 15-minute lunch presentation to PHATS athletic trainers. A separate exhibit booth includes two badges."],
        fee: ["커피 휴식 US$1,500. 점심 발표 US$5,000. 8×10피트 부스 US$3,000.", "Coffee break US$1,500. Lunch presentation US$5,000. 8×10 ft booth US$3,000."],
        extra: { url: "https://phatssphem.com/wp-content/uploads/2026/11/2027_Exhibitor_Prospectus_FINAL.pdf", label: ["전시 안내", "Exhibitor guide"] },
        url: "https://phatssphem.com/wp-content/uploads/2026/11/2027-Sponsorship-Opportunities.pdf"
      },
      url: "https://phatssphem.com/annual-conference/"
    },
    {
      start: "2027-06-21",
      region: "us",
      kind: "conference",
      end: "2027-06-24",
      name: "NATA Clinical Symposia & AT Expo",
      place: ["뉴올리언스, 루이지애나", "New Orleans, LA"],
      program: ["미국 선수 트레이너 협회의 임상 심포지엄과 전시회. 표의 날짜는 전체 행사 기준.", "Clinical symposia and exhibition for athletic trainers. The dates cover the full convention."],
      question: ["트레이너가 처치 기록에서 코치에게 전달할 내용만 어떻게 추리나요?", "How does an athletic trainer turn treatment notes into a coach-facing update?"],
      sponsorship: {
        type: "both",
        details: ["전시 계약업체만 전시장 내 20분 제품 시연 또는 55분 교육 세션을 후원할 수 있습니다. 부스는 별도입니다.", "Only exhibitors can sponsor a 20-minute product demo or 55-minute education session on the expo floor. Booth space is separate."],
        fee: ["시연 US$1,500. 교육 US$2,500. 부스 100–399ft² 구간은 ft²당 US$24.95.", "Demo US$1,500. Education US$2,500. Booth space US$24.95 per sq ft for 100–399 sq ft."],
        extra: { url: "https://www.nata.org/expo", label: ["후원 유형", "Options"] },
        url: "https://www.nata.org/sites/default/files/2026-12/NATA%202027%20Prospectus%2012-8-26.pdf"
      },
      url: "https://www.nata.org/expo"
    },
    {
      start: "2027-07-07",
      region: "us",
      kind: "conference",
      end: "2027-07-10",
      name: "NSCA National Conference · NSCACon",
      place: ["라스베이거스, 네바다", "Las Vegas, NV"],
      program: ["근력·체력 분야 코치와 연구자가 모이는 온·오프라인 행사. 조기 등록은 2027년 2월 중순 시작 예정.", "Hybrid conference for strength coaches and researchers. Early registration is scheduled for mid-February 2027."],
      question: ["점프나 근력 검사 결과에 따라 실제 훈련량이 바뀐 최근 사례가 있나요?", "When did a jump or strength test last change the prescribed workload?"],
      sponsorship: {
        type: "pending",
        details: ["NSCA의 2027년 라스베이거스 전시 세부 안내는 공개 예정입니다. 협회 후원 문의는 별도로 받습니다.", "Exhibit details for Las Vegas 2027 are pending. NSCA handles association sponsorship inquiries separately."],
        extra: { url: "https://www.nsca.com/about-us/sponsorship/", label: ["협회 후원", "Association sponsorship"] },
        url: "https://www.nsca.com/events/exhibitors/"
      },
      url: "https://www.nsca.com/events/conferences/NSCAcon/"
    },
    {
      start: "2027-09-10",
      region: "uk",
      kind: "conference",
      end: "2027-09-12",
      name: "UKSCA Annual Conference",
      place: ["영국 노팅엄 · East Midlands Conference Centre", "Nottingham, UK · East Midlands Conference Centre"],
      program: ["10일에는 전문 세미나와 실습 워크숍, 11–12일에는 재활과 퍼포먼스 분야를 아우르는 근력·체력 코치 학회가 열립니다.", "Specialist seminars and workshops on September 10 precede the September 11–12 conference for strength and conditioning practitioners across rehab and performance."],
      question: ["재활 단계가 바뀔 때 코치는 어느 기록을 근거로 다음 세션의 중량과 반복 수를 정하나요?", "When a rehab stage changes, which record guides the coach’s choice of load and reps for the next session?"],
      sponsorship: {
        type: "pending",
        details: ["2027년 전시·파트너십 패키지는 공개 예정입니다. 제품 시연에 관해 UKSCA에 문의할 수 있습니다.", "Exhibit and partnership packages for 2027 are pending. UKSCA accepts inquiries about in-person demonstrations."],
        url: "https://www.uksca.org.uk/conference/howtoexhibit"
      },
      url: "https://uksca.org.uk/conference"
    },
    {
      start: "2027-09-17",
      region: "us",
      kind: "team",
      name: "University of Colorado · Sports Medicine Fall Symposium",
      place: ["미국 · 장소 미정", "US · Venue pending"],
      program: ["하지 손상 평가부터 재활과 스포츠 복귀까지 다루는 온·오프라인 행사. 2027년 봄 등록 예정.", "Hybrid symposium on lower-extremity evaluation, rehabilitation and return to sport. Registration planned for spring 2027."],
      question: ["무릎이나 발목 부상 뒤 첫 팀 훈련에서 어떤 동작까지 허용하나요?", "After a knee or ankle injury, which movements are allowed at the first practice back?"],
      sponsorship: {
        type: "unknown",
        details: ["2027년 공지는 행사일과 봄 등록 계획을 안내합니다. 이번 회차의 후원·전시 조건은 미확인입니다.", "The 2027 notice announces the date and spring registration. Sponsorship and exhibit terms are unverified."]
      },
      url: "https://medschool.cuanschutz.edu/orthopedics/clinical-services/sports-medicine/news-and-events/cu-sports-medicine-fall-symposium/save-the-date-2027-cu-sports-medicine-fall-symposium"
    },
    {
      start: "2027-11-05",
      region: "au",
      kind: "conference",
      end: "2027-11-06",
      name: "ASCA International Conference on Applied Strength & Conditioning",
      place: ["호주 브리즈번 · Brisbane Convention and Exhibition Centre", "Brisbane, Australia · Brisbane Convention and Exhibition Centre"],
      program: ["호주 근력·체력 협회가 일정과 장소를 발표했습니다. 2027년 세부 프로그램은 추후 공지입니다.", "The Australian Strength and Conditioning Association has announced the dates and venue. The 2027 program is pending."],
      question: ["부상 전 훈련 부하와 복귀 첫 주 훈련량을 비교할 때 어떤 기록을 쓰나요?", "Which records do coaches use to compare pre-injury training load with the first week back?"],
      sponsorship: {
        type: "both",
        details: ["브리즈번 행사 후원·전시 문의는 ASCA가 받습니다. 세부 패키지는 개별 문의 대상입니다.", "ASCA lists a contact for sponsorship and exhibit inquiries for the Brisbane conference. Request package details from the organizer."],
        fee: ["ASCA에 견적 문의", "Request a quote from ASCA"]
      },
      url: "https://www.strengthandconditioning.org/international-conference/"
    },
    {
      start: "2026-11-14",
      region: "us",
      kind: "vendor",
      name: "VALD Practitioner’s Summit · Bridging the Gap Between Rehab to Performance",
      place: ["샌디에이고 · Point Loma Nazarene University", "San Diego, CA · Point Loma Nazarene University"],
      program: ["UC Irvine과 UC San Diego 실무진이 참여한 ACL 복귀, 검사와 훈련, 재활 이후 퍼포먼스 세션.", "UC Irvine and UC San Diego practitioners took part in sessions on ACL return, testing and post-rehab performance."],
      question: ["ACL 검사 결과 중 어떤 항목을 다음 훈련의 강도로 연결하나요?", "Which ACL test results directly change the intensity of the next session?"],
      sponsorship: {
        type: "unknown",
        details: ["VALD가 샌디에이고에서 개최한 실무 세미나입니다. 외부 후원사 모집 기록은 미확인입니다.", "VALD hosted the San Diego summit. An external sponsorship offer could not be verified."]
      },
      url: "https://www.eventbrite.com/e/practitioners-summit-bridging-the-gap-between-rehab-to-performance-registration-1997888733985"
    },
    {
      start: "2026-05-13",
      region: "us",
      kind: "conference",
      end: "2026-05-14",
      name: "High Performance Basketball Symposium",
      place: ["올랜도 · 센트럴플로리다대", "Orlando, FL · University of Central Florida"],
      program: ["대학 캠퍼스에서 열린 농구 퍼포먼스 심포지엄. 가속·감속과 방향 전환, 점프 측정을 다뤘습니다.", "A basketball symposium on campus covering acceleration, deceleration, changes of direction and jump testing."],
      question: ["농구 선수가 방향 전환 드릴을 다시 시작할 때 어떤 데이터를 확인하나요?", "What data do you check before a player resumes change-of-direction drills?"],
      sponsorship: {
        type: "unknown",
        details: ["2026년 올랜도 행사 자료에서 후원 조건은 확인되지 않았습니다. 주최 측 홈페이지는 다음 회차를 안내합니다.", "The Orlando 2026 materials do not establish sponsorship terms. The organizer’s homepage now lists the next edition."],
        extra: { url: "https://jbmorin.net/2026/07/18/high-performance-basketball-symposium-and-euroleague-strength-and-conditioning-coaches-associaton-summit-2026-take-homes/", label: ["2026년 발표자 기록", "2026 speaker recap"] }
      },
      url: "https://www.highperformancebasketball.com/index.cfm",
      programUrl: "https://jbmorin.net/2026/07/18/high-performance-basketball-symposium-and-euroleague-strength-and-conditioning-coaches-associaton-summit-2026-take-homes/"
    },
    {
      start: "2026-05-09",
      region: "us",
      kind: "vendor",
      name: "VALD × NSCA Practitioner’s Summit",
      place: ["콜로라도스프링스 · NSCA 본부", "Colorado Springs, CO · NSCA HQ"],
      program: ["농구 복귀 과정에서 부하를 단계적으로 늘려 점프 훈련까지 진행하는 세션과 대학팀 단체 검사 사례.", "Sessions included progressive loading through plyometrics in basketball RTP and collegiate group testing."],
      question: ["점프 훈련을 다시 허용한 근거를 농구 코치에게 어떻게 전달하나요?", "How do you explain to a basketball coach why a player can start jumping again?"],
      sponsorship: {
        type: "record",
        details: ["VALD와 NSCA가 협력해 NSCA 본부에서 개최했습니다. 외부 후원 모집 조건은 미확인입니다.", "VALD and NSCA collaborated on this summit at NSCA headquarters. External sponsorship terms are unverified."]
      },
      url: "https://www.linkedin.com/posts/vald-performance_practitioners-summit-nsca-hq-activity-7442949339397832704-bSKz"
    },
    {
      start: "2026-05-02",
      region: "us",
      kind: "team",
      end: "2026-05-03",
      name: "LA Rams × Cedars-Sinai × NFL · Emergency Care in Sport",
      place: ["로스앤젤레스 · 램스 훈련장", "Woodland Hills, CA · Rams training facility"],
      program: ["프로 구단 훈련장에서 응급 대응 시나리오와 역할 분담을 실습한 행사. 주제는 현장 응급처치입니다.", "A pro-team training facility hosted hands-on drills in emergency response and staff roles on the field."],
      question: ["현장 대응 뒤 의료진과 코치 사이에서 인계할 항목은 누가 정하나요?", "After an incident, who decides what medical staff should hand over to the coach?"],
      sponsorship: {
        type: "record",
        details: ["공식 일정에 휴식 시간, 도시락, 환영 리셉션 후원 항목과 응급 장비 전시가 있습니다. 후원사명은 공란입니다.", "The schedule lists sponsored breaks, boxed lunches, a reception and emergency equipment exhibits. Sponsor names were left blank."],
        url: "https://piedmont.cloud-cme.com/Assets/Piedmont/Activities/20333/UPDATED%202026%20ECS%20CONFERENCE%20SCHEDULE%202.16.26.pdf"
      },
      url: "https://www.cedars-sinai.org/newsroom/emergency-care-in-sport-conference-targets-athlete-safety-preparation/",
      programUrl: "https://piedmont.cloud-cme.com/Assets/Piedmont/Activities/20333/UPDATED%202026%20ECS%20CONFERENCE%20SCHEDULE%202.16.26.pdf"
    },
    {
      start: "2026-04-04",
      region: "us",
      kind: "conference",
      name: "Basketball Performance Collective (BPC) 2026",
      place: ["피닉스, 애리조나", "Phoenix, AZ"],
      program: ["농구팀이 데이터를 해석하고 스태프 사이에서 선수의 참여 가능 여부를 조율하는 과정을 다뤘습니다.", "The program addressed interpreting basketball data and aligning staff on player availability."],
      question: ["훈련 참여 상태가 달라지면 코치와 의료진이 같은 정보를 언제 확인하나요?", "When availability changes, how soon can coaches and medical staff see the same update?"],
      sponsorship: {
        type: "record",
        details: ["Matrix, Life Fitness / Hammer Strength, Ancore, Kinexon이 후원사로 소개됐습니다. 개장 때와 점심시간에 업체 전시가 열렸습니다.", "BPC listed Matrix, Life Fitness / Hammer Strength, Ancore and Kinexon as sponsors. Vendors exhibited at opening and lunch."]
      },
      url: "https://basketballperformancecollective.com/events/2026/",
      programUrl: "https://cscca.org/content.aspx?module_id=611978&page_id=22"
    },
    {
      start: "2026-03-27",
      region: "us",
      kind: "vendor",
      name: "Nike × VALD Practitioner’s Summit",
      place: ["비버턴, 오리건 · Nike 본사", "Beaverton, OR · Nike HQ"],
      program: ["프로 선수의 준비도를 평가하는 포스플레이트·근력계 활용과 반복 스프린트, 여자축구 복귀 사례.", "Sessions covered force plates and dynamometry for pro athlete readiness, repeated sprints and a return-to-play case in women’s soccer."],
      question: ["당일 측정 결과가 실제로 바꾼 훈련 메뉴를 하나만 예로 들 수 있나요?", "Can you name one drill that changed because of a same-day test?"],
      sponsorship: {
        type: "record",
        details: ["Nike와 VALD가 Nike 본사에서 공동 개최했습니다. 제3자 후원 조건은 미확인입니다.", "Nike and VALD co-hosted the event at Nike headquarters. Third-party sponsorship terms are unverified."]
      },
      url: "https://eventurf.nike.com/e/Nike-X-Vald-PS"
    }
  ]
};
