const LECTURES_80_20 = [
  {
    id: "m1-packet-flow",
    tag: "CCNA 80/20 • Module 1",
    title: "Đường đi của gói tin & OSI/TCP-IP",
    summary: "Hiểu bản chất Encapsulation, ARP và cách Switch/Router xử lý gói tin — nền tảng cho mọi bài troubleshooting.",
    slides: [
      {
        heading: "1. Quy tắc 80/20 về OSI & TCP/IP",
        bullets: [
          "Tầng 2 (Data Link): Giao tiếp trong CÙNG mạng LAN bằng địa chỉ MAC (Frame).",
          "Tầng 3 (Network): Giao tiếp LIÊN MẠNG bằng địa chỉ IP (Packet).",
          "Tầng 4 (Transport): Phân biệt ứng dụng bằng Port (TCP tin cậy 3-way handshake vs UDP nhanh không kết nối)."
        ],
        diagram: "App Data → [L4: Port + Data = Segment] → [L3: IP + Segment = Packet] → [L2: MAC + Packet + FCS = Frame]",
        narration: "Chào mừng bạn đến với bài giảng 80 20 đầu tiên. Khi học OSI, bạn không cần học vẹt 7 tầng phức tạp. Chỉ cần nhớ 3 tầng cốt lõi: Tầng 2 dùng địa chỉ MAC để đi trong cùng một mạng LAN. Tầng 3 dùng địa chỉ IP để đi xuyên qua các Router. Và Tầng 4 dùng số Port để biết gói tin thuộc về ứng dụng nào, như web hay SSH."
      },
      {
        heading: "2. Cách PC gửi gói tin ra Internet",
        bullets: [
          "Bước 1: PC kiểm tra IP đích có cùng Subnet với mình không.",
          "Bước 2: Nếu KHÁC Subnet → PC không tìm MAC của đích, mà dùng ARP tìm MAC của Default Gateway (Router).",
          "Bước 3: Qua mỗi Router, IP nguồn/đích giữ nguyên (trừ NAT), nhưng MAC nguồn/đích ĐỔI MỚI ở từng chặng."
        ],
        diagram: "PC (IP:10.1, MAC:AA) --[Dst MAC: GW]--> Router --[Dst MAC: Server]--> Web Server",
        narration: "Một bẫy rất hay gặp khi đi thi: Địa chỉ IP nguồn và đích giữ nguyên suốt hành trình từ PC tới Server, nhưng địa chỉ MAC nguồn và MAC đích sẽ thay đổi liên tục qua mỗi chặng Router. Nếu đích nằm khác mạng, PC sẽ gửi ARP hỏi địa chỉ MAC của Default Gateway chứ không hỏi MAC của máy chủ ở xa."
      }
    ]
  },
  {
    id: "m2-subnetting",
    tag: "CCNA 80/20 • Module 2",
    title: "Subnetting 10 giây bằng Magic Number",
    summary: "Không cần đổi toàn bộ ra nhị phân — chỉ cần 1 phép trừ là ra Network, Broadcast và dải Host.",
    slides: [
      {
        heading: "1. Bảng vàng Magic Number (/24 đến /30)",
        bullets: [
          "/24 = .0 (254 host) | /25 = .128 (bước nhảy 128, 126 host) | /26 = .192 (bước nhảy 64, 62 host)",
          "/27 = .224 (bước nhảy 32, 30 host) | /28 = .240 (bước nhảy 16, 14 host)",
          "/29 = .248 (bước nhảy 8, 6 host) | /30 = .252 (bước nhảy 4, 2 host — chuẩn cho link point-to-point)"
        ],
        diagram: "Bước nhảy (Magic Number) = 256 - Octet thú vị của Subnet Mask",
        narration: "Để chia mạng trong 10 giây mà không cần nháp nhị phân, hãy dùng quy tắc Magic Number. Lấy 256 trừ đi octet khác 0 và khác 255 của Subnet Mask. Ví dụ xuyệt 26 là 255.255.255.192, lấy 256 trừ 192 bằng 64. Vậy các mạng con sẽ nhảy từng bước 64: không, 64, 128, 192."
      },
      {
        heading: "2. Ví dụ thực chiến: 192.168.10.135/26",
        bullets: [
          "Bước nhảy = 64 → Các Network ID là: .0, .64, .128, .192.",
          "Số 135 nằm giữa 128 và 192 → Network ID = 192.168.10.128.",
          "Broadcast = Mạng kế tiếp trừ 1 = 192.168.10.191. Host dùng được: .129 đến .190."
        ],
        diagram: "[Net: .128] --- (Host: .129 -> .190) --- [Bcast: .191] | [Next Net: .192]",
        narration: "Áp dụng ngay cho IP 192.168.10.135 xuyệt 26. Bước nhảy là 64, nên số 135 lọt vào khoảng từ 128 đến 192. Vậy Network ID là 128. Broadcast là mạng kế tiếp 192 trừ đi 1, tức là 191. Dải host dùng được là từ 129 đến 190."
      }
    ]
  },
  {
    id: "m3-switching",
    tag: "CCNA 80/20 • Module 3",
    title: "Switching: VLAN, Trunk, STP & EtherChannel",
    summary: "80% câu hỏi Layer 2 xoay quanh Trunk 802.1Q, bầu chọn Root Bridge STP và điều kiện gộp EtherChannel.",
    slides: [
      {
        heading: "1. Access Port vs Trunk Port (802.1Q)",
        bullets: [
          "Access Port: Chỉ thuộc 1 VLAN, gửi frame KHÔNG gắn thẻ VLAN tag tới PC.",
          "Trunk Port: Chở nhiều VLAN giữa các Switch, chèn thêm 4-byte 802.1Q tag.",
          "Native VLAN: VLAN duy nhất đi qua Trunk KHÔNG bị gắn tag (mặc định VLAN 1 — đi làm nên đổi sang VLAN riêng để bảo mật)."
        ],
        diagram: "Switch A --[802.1Q Trunk: VLAN 10, 20 | Native: 99]--> Switch B",
        narration: "Trên Switch, Access port chỉ phục vụ 1 VLAN cho thiết bị đầu cuối. Còn Trunk port kết nối giữa các Switch để chở nhiều VLAN cùng lúc bằng chuẩn 802.1Q. Lưu ý cực kỳ quan trọng: hai đầu dây Trunk phải cấu hình trùng Native VLAN, nếu lệch nhau sẽ báo lỗi Native VLAN mismatch và có thể gây rò rỉ lưu lượng."
      },
      {
        heading: "2. STP Root Bridge & PortFast / BPDU Guard",
        bullets: [
          "Bầu Root Bridge: Switch nào có Bridge ID (Priority + MAC) NHỎ NHẤT sẽ thắng. Mặc định Priority = 32768.",
          "PortFast: Gắn trên port nối PC để vào Forwarding ngay, bỏ qua 30 giây chờ Listening/Learning.",
          "BPDU Guard: Tự động khóa port (err-disabled) nếu ai đó cắm nhầm Switch lạ vào port Access."
        ],
        diagram: "Bridge ID = Priority (32768 + VLAN) + MAC  |  Priority nhỏ nhất = Root Bridge",
        narration: "Spanning Tree Protocol chống lặp vòng Layer 2 bằng cách bầu một Root Bridge làm gốc. Switch có Priority nhỏ nhất sẽ thắng, nếu bằng nhau thì so địa chỉ MAC nhỏ nhất. Trên các cổng cắm máy tính, luôn bật PortFast để có mạng ngay và bật BPDU Guard để chống người dùng cắm nhầm switch gây sập mạng."
      }
    ]
  },
  {
    id: "m4-routing-ospf",
    tag: "CCNA 80/20 • Module 4",
    title: "IP Routing & OSPF Cốt Lõi",
    summary: "Nắm chắc Longest Prefix Match, Administrative Distance và 5 điều kiện bắt buộc để OSPF lên Full.",
    slides: [
      {
        heading: "1. Router chọn đường theo thứ tự nào?",
        bullets: [
          "Ưu tiên 1 — Longest Prefix Match: Prefix dài nhất luôn thắng (/28 thắng /24, bất kể AD hay Metric).",
          "Ưu tiên 2 — Administrative Distance (AD): Độ tin cậy giao thức (Connected 0 < Static 1 < eBGP 20 < EIGRP 90 < OSPF 110).",
          "Ưu tiên 3 — Metric: Cùng giao thức mới so sánh Metric (OSPF dùng Cost)."
        ],
        diagram: "1. Longest Prefix (/28 > /24)  →  2. Lowest AD (Static 1 < OSPF 110)  →  3. Lowest Metric",
        narration: "Đây là câu hỏi kinh điển bậc nhất trong CCNA: Router luôn ưu tiên Longest Prefix Match trước tiên! Nghĩa là một route xuyệt 28 của OSPF vẫn thắng một route xuyệt 24 của Static Route. Chỉ khi hai route có cùng độ dài prefix, Router mới xét đến Administrative Distance nhỏ nhất."
      },
      {
        heading: "2. OSPF lên Neighbor cần khớp gì?",
        bullets: [
          "Bắt buộc khớp giữa 2 Router: Area ID, Hello/Dead Timer, Subnet Mask, Authentication và Stub Flag.",
          "7 trạng thái: Down → Init → 2-Way (bầu DR/BDR) → ExStart → Exchange → Loading → Full.",
          "Mạng Point-to-Point không cần bầu DR/BDR; mạng Broadcast bầu DR/BDR theo Priority cao nhất rồi tới Router ID."
        ],
        diagram: "Down → Init → 2-Way (DR/BDR) → ExStart → Exchange → Loading → FULL",
        narration: "Khi debug OSPF không lên được trạng thái Full, 80 phần trăm nguyên nhân là lệch Area ID, lệch Hello hoặc Dead timer, hoặc lệch Subnet mask giữa hai đầu dây. Ngoài ra, nếu thấy trạng thái dừng ở 2-Way trên mạng Broadcast thì đó là bình thường giữa hai router DROTHER với nhau."
      }
    ]
  },
  {
    id: "m5-services-sec",
    tag: "CCNA 80/20 • Module 5",
    title: "ACL, NAT/PAT & Bảo Mật Layer 2",
    summary: "Quy tắc đặt ACL đúng chỗ, phân biệt 4 khái niệm NAT và bộ 3 bảo vệ Switch: Port Security + Snooping + DAI.",
    slides: [
      {
        heading: "1. Quy tắc đặt Standard vs Extended ACL",
        bullets: [
          "Standard ACL (1-99): Chỉ lọc theo IP nguồn → Đặt GẦN ĐÍCH để tránh chặn nhầm các hướng khác.",
          "Extended ACL (100-199): Lọc theo IP nguồn, đích, Protocol, Port → Đặt GẦN NGUỒN để chặn rác ngay từ đầu.",
          "Luôn đọc từ trên xuống dưới (Top-Down) và cuối mỗi ACL luôn có dòng ẩn: implicit deny any."
        ],
        diagram: "Extended ACL (Gần Nguồn) ---> [Router] ---> Standard ACL (Gần Đích)",
        narration: "Nhớ mẹo này cho ACL: Extended kiểm tra chi tiết cả nguồn, đích và port nên đặt càng gần nguồn càng tốt để tiết kiệm băng thông. Còn Standard chỉ nhìn mỗi IP nguồn nên phải đặt gần đích để tránh chặn oan lưu lượng đi nơi khác. Và đừng quên dòng deny any ẩn ở cuối mỗi ACL."
      },
      {
        heading: "2. Bộ 3 bảo mật Switch: Port Security, DHCP Snooping, DAI",
        bullets: [
          "Port Security: Giới hạn số lượng MAC trên port Access, chống MAC Flooding.",
          "DHCP Snooping: Đánh dấu cổng nối DHCP Server thật là Trusted, các cổng còn lại là Untrusted để chặn giả mạo DHCP.",
          "Dynamic ARP Inspection (DAI): Dùng bảng binding của DHCP Snooping để chặn tấn công ARP Spoofing."
        ],
        diagram: "DHCP Snooping (Trusted Uplink) ===[Binding Table]===> DAI (Chống ARP Spoofing)",
        narration: "Trong bảo mật mạng nội bộ Layer 2, bộ 3 công cụ đi liền với nhau là Port Security để khóa MAC, DHCP Snooping để chặn máy chủ DHCP giả mạo, và Dynamic ARP Inspection dùng chính bảng dữ liệu của DHCP Snooping để ngăn chặn tấn công ARP Spoofing."
      }
    ]
  },
  {
    id: "m6-ccnp-cef-routing",
    tag: "CCNP 80/20 • Module 6",
    title: "CCNP Core: CEF, EIGRP DUAL & OSPF LSA",
    summary: "Bước sang CCNP ENCOR: hiểu cách Router chuyển tiếp tốc độ cao bằng phần cứng và cấu trúc LSA trong OSPF Multi-Area.",
    slides: [
      {
        heading: "1. CEF (Cisco Express Forwarding)",
        bullets: [
          "Process Switching (chậm nhất): CPU xử lý từng gói tin một.",
          "CEF (nhanh nhất, mặc định): Dùng 2 bảng FIB (từ Routing Table) và Adjacency Table (từ ARP/Layer 2).",
          "Nhờ CEF, gói tin chuyển tiếp ở Data Plane mà không cần làm phiền CPU."
        ],
        diagram: "Routing Table → [FIB]  +  ARP Table → [Adjacency Table]  =  CEF Hardware Forwarding",
        narration: "Ở cấp độ CCNP, bạn cần hiểu cách Router đẩy hàng triệu gói tin mỗi giây nhờ CEF. CEF tách riêng Control Plane và Data Plane bằng hai bảng: bảng FIB sao chép từ bảng định tuyến, và bảng Adjacency chứa sẵn thông tin Layer 2 header từ bảng ARP."
      },
      {
        heading: "2. OSPF LSA Types (1 đến 5 & 7) cần nhớ",
        bullets: [
          "LSA 1 (Router) & LSA 2 (Network/DR): Chỉ lưu hành TRONG nội bộ 1 Area.",
          "LSA 3 (Summary): Do ABR tạo ra để quảng bá mạng giữa các Area (ký hiệu O IA).",
          "LSA 5 (External): Do ASBR tạo ra khi redistribute từ ngoài vào OSPF (O E1/E2). Trong NSSA dùng LSA 7."
        ],
        diagram: "Intra-Area: LSA 1,2  |  Inter-Area (ABR): LSA 3  |  External (ASBR): LSA 5 (hoặc 7 ở NSSA)",
        narration: "Với OSPF nhiều vùng trong CCNP, hãy nhớ 4 loại LSA quan trọng nhất: LSA 1 và 2 chỉ nằm trong cùng một Area. LSA 3 do router biên vùng ABR phát ra để nối các Area với nhau. Còn LSA 5 do ASBR phát ra khi bơm route từ giao thức khác vào OSPF."
      }
    ]
  },
  {
    id: "m7-ccnp-bgp-vxlan",
    tag: "CCNP 80/20 • Module 7",
    title: "CCNP Core: BGP, VRF & VXLAN",
    summary: "Xương sống của mạng Internet và Data Center: BGP Path Selection, tách bảng định tuyến bằng VRF và mở rộng Layer 2 với VXLAN.",
    slides: [
      {
        heading: "1. BGP Path Selection (4 bước đầu ăn điểm)",
        bullets: [
          "1. Weight: Cao nhất thắng (chỉ có trên Cisco, giá trị cục bộ không gửi sang peer).",
          "2. Local Preference: Cao nhất thắng (dùng điều khiển chiều ĐI RA cho toàn bộ AS).",
          "3. Locally Originated: Route tự tạo (network/redistribute) thắng route học từ peer.",
          "4. AS-Path: Ngắn nhất thắng (thường dùng AS-Path Prepending để điều khiển chiều ĐI VÀO)."
        ],
        diagram: "Weight (Local) → Local Pref (Outbound) → Originate → AS-Path (Inbound) → Origin → MED",
        narration: "BGP có tới 11 tiêu chí chọn đường, nhưng 80 phần trăm bài tập và thực tế chỉ dùng 4 tiêu chí đầu tiên. Weight lớn nhất thắng ở cục bộ. Local Preference lớn nhất thắng để điều hướng lưu lượng đi ra ngoài AS. Tiếp theo là route tự sinh, và thứ tư là AS-Path ngắn nhất."
      },
      {
        heading: "2. VRF & VXLAN (Giải pháp mạng hiện đại)",
        bullets: [
          "VRF (Virtual Routing and Forwarding): Chia 1 Router vật lý thành nhiều bảng định tuyến độc lập (cho phép trùng IP giữa các khách hàng).",
          "VXLAN: Đóng gói Frame Layer 2 vào gói UDP Layer 3, dùng VNI 24-bit cho phép tới 16 triệu mạng ảo (vượt giới hạn 4094 VLAN)."
        ],
        diagram: "[L2 Frame] → bọc trong [VXLAN Header (VNI 24-bit) + UDP + Outer IP] → chạy qua L3 Underlay",
        narration: "VRF giúp tách biệt hoàn toàn bảng định tuyến của nhiều phòng ban hoặc khách hàng trên cùng một thiết bị. Còn VXLAN giải quyết giới hạn 4094 VLAN truyền thống bằng cách đóng gói khung Layer 2 vào trong gói tin UDP Layer 3 với mã định danh VNI 24 bit, tạo ra tới 16 triệu phân đoạn mạng."
      }
    ]
  },
  {
    id: "m8-ccnp-sdx-auto",
    tag: "CCNP 80/20 • Module 8",
    title: "SD-Access, SD-WAN & Network Automation",
    summary: "Phần kiến trúc mới chiếm tỷ trọng lớn trong đề thi CCNP ENCOR: Controller-based Networking và API.",
    slides: [
      {
        heading: "1. Cisco SD-Access vs SD-WAN",
        bullets: [
          "SD-Access (Campus LAN): Underlay (IS-IS/OSPF) + Overlay Data Plane (VXLAN) + Control Plane (LISP) + Policy (TrustSec SGT).",
          "SD-WAN (WAN): vManage (Quản trị/GUI), vSmart (Control Plane - OMP), vBond (Orchestrator xác thực ban đầu), cEdge/vEdge (Data Plane)."
        ],
        diagram: "SD-Access = LISP + VXLAN + SGT  |  SD-WAN = vManage + vSmart + vBond + Edge",
        narration: "Đừng nhầm lẫn giữa SD-Access và SD-WAN trong đề thi ENCOR. SD-Access dùng cho mạng nội bộ Campus với bộ ba LISP, VXLAN và TrustSec. Còn SD-WAN dùng cho mạng diện rộng WAN với ba bộ não điều khiển là vManage để quản lý, vSmart để điều phối định tuyến OMP, và vBond để xác thực thiết bị."
      },
      {
        heading: "2. NETCONF, RESTCONF & YANG",
        bullets: [
          "YANG: Ngôn ngữ mô hình hóa dữ liệu cấu trúc (như bản thiết kế dữ liệu).",
          "NETCONF: Chạy trên SSH port 830, dùng dữ liệu XML, hỗ trợ candidate config & rollback.",
          "RESTCONF: Chạy trên HTTPS port 443, dùng chuẩn RESTful API với JSON hoặc XML."
        ],
        diagram: "YANG Model  ==>  NETCONF (SSH 830 / XML)  |  RESTCONF (HTTPS 443 / JSON)",
        narration: "Cuối cùng về tự động hóa mạng: YANG là khuôn mẫu định nghĩa dữ liệu. Để giao tiếp với thiết bị mạng qua YANG, ta có hai giao thức chính là NETCONF chạy qua SSH cổng 830 dùng XML, và RESTCONF chạy qua HTTPS cổng 443 dùng JSON hoặc XML."
      }
    ]
  }
];
