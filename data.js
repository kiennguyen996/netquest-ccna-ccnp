const ROADMAPS = {
  ccna: [
    // Tuần 1: Nền tảng mạng & Mô hình
    { day: 1, week: 1, tag: "CCNA", title: "OSI & TCP/IP Model", task: "Phân biệt 7 tầng OSI và 4 tầng TCP/IP, đóng gói dữ liệu (PDU: Segment, Packet, Frame)." },
    { day: 2, week: 1, tag: "CCNA", title: "Cáp mạng & Ethernet Frame", task: "Hiểu UTP Cat5e/6, Fiber Single/Multi-mode, cấu trúc Ethernet Header & MAC Address." },
    { day: 3, week: 1, tag: "CCNA", title: "Switch hoạt động thế nào?", task: "Cơ chế Learning, Flooding, Forwarding và MAC Address Table." },
    { day: 4, week: 1, tag: "CCNA", title: "Hệ nhị phân & IPv4 cơ bản", task: "Chuyển đổi nhị phân ↔ thập phân nhanh, phân biệt Class A/B/C và Private IP." },
    { day: 5, week: 1, tag: "CCNA", title: "Subnetting căn bản (/24 - /30)", task: "Tính Network ID, Broadcast, Host khả dụng bằng phương pháp Magic Number (256 - mask)." },
    { day: 6, week: 1, tag: "CCNA", title: "VLSM & Chia mạng thực tế", task: "Chia subnet kích thước khác nhau cho nhiều phòng ban mà không lãng phí IP." },
    { day: 7, week: 1, tag: "Lab", title: "Tổng kết Tuần 1 + Đấu Boss", task: "Làm 10 bài Subnetting Arena đạt độ chính xác > 90% và đánh Boss Tuần 1." },

    // Tuần 2: Switching, VLAN, STP
    { day: 8, week: 2, tag: "CCNA", title: "Cisco IOS CLI cơ bản", task: "Thành thạo User EXEC (>), Privileged (#), Global Config (config)#, lưu config." },
    { day: 9, week: 2, tag: "CCNA", title: "VLAN & Access Port", task: "Tạo VLAN, gán port vào VLAN, hiểu Broadcast Domain." },
    { day: 10, week: 2, tag: "CCNA", title: "Trunking 802.1Q & Native VLAN", task: "Cấu hình trunk giữa 2 Switch, allowed VLAN và bảo mật Native VLAN." },
    { day: 11, week: 2, tag: "CCNA", title: "DTP & VTP (Nhận biết)", task: "Hiểu chế độ trunk dynamic auto/desirable và lý do thường tắt DTP bằng switchport nonegotiate." },
    { day: 12, week: 2, tag: "CCNA", title: "STP (802.1D) & Root Bridge", task: "Cách bầu chọn Root Bridge (Priority + MAC), Root Port, Designated Port." },
    { day: 13, week: 2, tag: "CCNA", title: "RSTP (802.1w) & PortFast/BPDU Guard", task: "Tăng tốc hội tụ STP, bảo vệ port access với PortFast và BPDU Guard." },
    { day: 14, week: 2, tag: "Lab", title: "EtherChannel (LACP & PAgP)", task: "Gộp nhiều link vật lý thành 1 Port-Channel, thực hành CLI Lab VLAN + Trunk." },

    // Tuần 3: IP Routing & OSPF
    { day: 15, week: 3, tag: "CCNA", title: "Router-on-a-Stick & Layer 3 Switch", task: "Định tuyến giữa các VLAN bằng subinterface (encapsulation dot1Q) và SVI." },
    { day: 16, week: 3, tag: "CCNA", title: "Static Route & Default Route", task: "Cấu hình ip route, Next-hop vs Exit-interface, Floating Static Route." },
    { day: 17, week: 3, tag: "CCNA", title: "Administrative Distance & Metric", task: "Thuộc bảng AD (Connected 0, Static 1, OSPF 110, EIGRP 90, eBGP 20)." },
    { day: 18, week: 3, tag: "CCNA", title: "OSPF Single-Area (Cơ bản)", task: "Router ID, Hello/Dead timer, Wildcard mask, lệnh network trong OSPF." },
    { day: 19, week: 3, tag: "CCNA", title: "OSPF Neighbor States & DR/BDR", task: "7 trạng thái OSPF (Down → Full), bầu chọn DR/BDR trên mạng Broadcast." },
    { day: 20, week: 3, tag: "CCNA", title: "OSPF Cost & Passive-Interface", task: "Tính Cost theo Reference Bandwidth, tắt Hello trên port LAN bằng passive-interface." },
    { day: 21, week: 3, tag: "Lab", title: "Lab tổng hợp Inter-VLAN + OSPF", task: "Hoàn thành 2 bài CLI Lab OSPF và ôn Flashcards Routing." },

    // Tuần 4: IPv6 & IP Services
    { day: 22, week: 4, tag: "CCNA", title: "IPv6 Addressing & Rút gọn", task: "Quy tắc bỏ số 0 đầu và thay cụm ::, phân biệt Global Unicast, Link-Local (FE80::)." },
    { day: 23, week: 4, tag: "CCNA", title: "SLAAC, NDP & IPv6 Static Route", task: "Cơ chế Router Solicitation / Advertisement, cấu hình ipv6 route." },
    { day: 24, week: 4, tag: "CCNA", title: "DHCPv4 & DHCP Relay", task: "Quy trình DORA, cấu hình ip dhcp pool và ip helper-address." },
    { day: 25, week: 4, tag: "CCNA", title: "DNS, NTP, Syslog & SNMP", task: "Đồng bộ giờ NTP, mức độ log Syslog (0-7), SNMPv2c vs SNMPv3." },
    { day: 26, week: 4, tag: "CCNA", title: "NAT (Static, Dynamic, PAT)", task: "Inside Local/Global, Outside Local/Global, cấu hình PAT (overload)." },
    { day: 27, week: 4, tag: "CCNA", title: "FHRP: HSRP cơ bản", task: "Active/Standby Router, Virtual IP, Preempt và Priority." },
    { day: 28, week: 4, tag: "Lab", title: "Tổng kết Tuần 4 + Boss Battle", task: "Chinh phục 1 trận Boss Battle toàn bộ chủ đề IP Services." },

    // Tuần 5: Security & Wireless
    { day: 29, week: 5, tag: "CCNA", title: "Standard & Extended ACL", task: "Vị trí đặt Standard ACL (gần đích) và Extended ACL (gần nguồn), thứ tự top-down." },
    { day: 30, week: 5, tag: "CCNA", title: "Port Security & DHCP Snooping", task: "Giới hạn MAC trên port, sticky MAC, violation modes (Shutdown/Restrict/Protect)." },
    { day: 31, week: 5, tag: "CCNA", title: "Dynamic ARP Inspection (DAI)", task: "Chống ARP Spoofing dựa vào bảng DHCP Snooping Binding." },
    { day: 32, week: 5, tag: "CCNA", title: "AAA, SSH & Bảo mật thiết bị", task: "Tạo user, RSA key, transport input ssh thay thế Telnet." },
    { day: 33, week: 5, tag: "CCNA", title: "Wireless Fundamentals", task: "2.4GHz (kênh 1,6,11) vs 5GHz, Autonomous AP vs Lightweight AP + WLC (CAPWAP)." },
    { day: 34, week: 5, tag: "CCNA", title: "Wireless Security (WPA2/WPA3)", task: "PSK vs 802.1X (RADIUS), cấu hình cơ bản WLAN trên WLC." },
    { day: 35, week: 5, tag: "Lab", title: "Lab Security CLI + Flashcards", task: "Hoàn thành bài CLI ACL & SSH, ôn lại các thẻ bảo mật." },

    // Tuần 6: Automation & QoS
    { day: 36, week: 6, tag: "CCNA", title: "QoS cơ bản", task: "Classification, Marking (DSCP/CoS), Queuing, Policing vs Shaping." },
    { day: 37, week: 6, tag: "CCNA", title: "Kiến trúc SDN & Cisco DNA Center", task: "Control Plane vs Data Plane vs Management Plane, Northbound/Southbound APIs." },
    { day: 38, week: 6, tag: "CCNA", title: "REST API & JSON", task: "GET/POST/PUT/DELETE, đọc cấu trúc JSON (object, array, key-value)." },
    { day: 39, week: 6, tag: "CCNA", title: "Ansible, Puppet, Chef", task: "Phân biệt Agentless (Ansible - YAML) vs Agent-based (Puppet/Chef)." },
    { day: 40, week: 6, tag: "CCNA", title: "WAN & VPN (Site-to-Site / GRE)", task: "MPLS, Metro Ethernet, IPSec vs GRE tunnel." },
    { day: 41, week: 6, tag: "Lab", title: "Rà soát lỗ hổng kiến thức", task: "Ôn lại các thẻ Flashcard đánh dấu Khó." },
    { day: 42, week: 6, tag: "Lab", title: "Mock Exam #1", task: "Đấu Boss + làm 15 câu Subnetting dưới 10 phút." },

    // Tuần 7-8: Ôn thi & Thực chiến (Ngày 43-60)
    ...Array.from({ length: 18 }, (_, i) => {
      const d = 43 + i;
      const week = d <= 49 ? 7 : 8;
      const topics = [
        ["Luyện đề Subnetting + VLSM nâng cao", "Đạt combo x10 trong Đấu trường Subnetting."],
        ["Troubleshooting Layer 2 (VLAN/Trunk/STP)", "Phân tích lỗi mismatch native VLAN và blocking port."],
        ["Troubleshooting OSPF", "Kiểm tra mismatch Area, Hello/Dead timer, MTU, Subnet."],
        ["Troubleshooting ACL & NAT", "Đọc config tìm dòng implicit deny hoặc sai inside/outside."],
        ["Ôn tập IPv6 & DHCPv6", "Nhớ rõ multicast FF02::1, FF02::2 và Link-Local."],
        ["Ôn tập Wireless & Security", "Nắm chắc CAPWAP UDP 5246/5247 và WPA2/3."],
        ["Thi thử tổng hợp Tuần 7", "Đánh bại Exam Boss với HP còn > 60%."],
        ["Ôn tập Automation & SDN", "JSON syntax, REST HTTP status codes (200, 201, 401, 404)."],
        ["Luyện tốc độ CLI Lab", "Giải lại toàn bộ CLI Lab không cần xem gợi ý."],
        ["Ôn bảng Port & Protocol", "SSH 22, Telnet 23, TFTP 69, SNMP 161/162, NTP 123."],
        ["Ôn Administrative Distance & Metric", "Không nhầm lẫn AD của các giao thức định tuyến."],
        ["Troubleshooting EtherChannel", "Kiểm tra mismatch speed/duplex/VLAN/mode LACP."],
        ["Rà soát toàn bộ Flashcards", "Đưa số thẻ cần ôn về 0."],
        ["Thi thử tổng hợp #2", "Thử thách tốc độ trả lời nhanh."],
        ["Thi thử tổng hợp #3", "Tập trung các câu hỏi tình huống (Scenario-based)."],
        ["Ôn nhẹ các ghi chú sai", "Đọc lại giải thích của những câu từng làm sai."],
        ["Giả lập ngày thi", "15 phút Subnetting + 20 phút CLI + 1 trận Boss."],
        ["Tốt nghiệp CCNA! 🎉", "Sẵn sàng thi 200-301 hoặc bước tiếp lên CCNP ENCOR."]
      ];
      return { day: d, week, tag: week === 7 ? "Review" : "Exam Prep", title: topics[i][0], task: topics[i][1] };
    })
  ],

  ccna_ccnp: [
    // Giai đoạn 1: Ngày 1-25 (CCNA Cốt lõi tăng tốc)
    { day: 1, week: 1, tag: "CCNA", title: "OSI, TCP/IP & Ethernet", task: "Nắm chắc Encapsulation, MAC table và ARP." },
    { day: 2, week: 1, tag: "CCNA", title: "Subnetting & VLSM tốc độ cao", task: "Thành thạo Magic Number trong Đấu trường Subnetting." },
    { day: 3, week: 1, tag: "CCNA", title: "VLAN, Trunk 802.1Q & Native VLAN", task: "Cấu hình thành thạo access/trunk và allowed vlan." },
    { day: 4, week: 1, tag: "CCNA", title: "STP, RSTP & MSTP", task: "Root election, PortFast, BPDU Guard, Root Guard, Loop Guard." },
    { day: 5, week: 1, tag: "CCNA", title: "EtherChannel (LACP / PAgP)", task: "Active/Passive, Desirable/Auto và Layer 3 Port-Channel." },
    { day: 6, week: 1, tag: "CCNA", title: "Inter-VLAN Routing & Static", task: "SVI, Router-on-a-Stick, Floating Static Route." },
    { day: 7, week: 1, tag: "Lab", title: "Boss Tuần 1 + CLI Switching", task: "Giải sạch CLI Lab Layer 2 không cần gợi ý." },

    { day: 8, week: 2, tag: "CCNA", title: "OSPF Single & Multi-Area", task: "Area 0 backbone, ABR, ASBR, LSA Types 1-5." },
    { day: 9, week: 2, tag: "CCNA", title: "OSPF Network Types & Tuning", task: "Broadcast vs Point-to-Point, DR/BDR, Cost, Priority." },
    { day: 10, week: 2, tag: "CCNA", title: "IPv6 & OSPFv3", task: "Link-Local, EUI-64, SLAAC và định tuyến IPv6." },
    { day: 11, week: 2, tag: "CCNA", title: "NAT/PAT & ACL", task: "Extended ACL, Named ACL và NAT Overload." },
    { day: 12, week: 2, tag: "CCNA", title: "DHCP, NTP, SNMPv3, Syslog", task: "Dịch vụ mạng cốt lõi và quản trị giám sát." },
    { day: 13, week: 2, tag: "CCNA", title: "Layer 2 Security", task: "Port Security, DHCP Snooping, DAI." },
    { day: 14, week: 2, tag: "Lab", title: "Boss Tuần 2 + CLI OSPF", task: "Đánh Boss và hoàn thành CLI Lab OSPF." },

    // Giai đoạn 2: Ngày 15-60 (CCNP ENCOR 350-401)
    { day: 15, week: 3, tag: "CCNP", title: "Enterprise Network Design", task: "3-Tier (Core/Dist/Access) vs 2-Tier Spine-Leaf, High Availability." },
    { day: 16, week: 3, tag: "CCNP", title: "CEF (Cisco Express Forwarding)", task: "FIB & Adjacency Table, Process Switching vs Fast Switching vs CEF." },
    { day: 17, week: 3, tag: "CCNP", title: "FHRP nâng cao: HSRP, VRRP, GLBP", task: "So sánh cơ chế load balancing của GLBP với HSRP/VRRP." },
    { day: 18, week: 3, tag: "CCNP", title: "EIGRP nâng cao (DUAL)", task: "FD, RD/AD, Feasible Condition, Stuck-in-Active, Stub." },
    { day: 19, week: 3, tag: "CCNP", title: "OSPF LSA Types 1-7 & Stub Areas", task: "Stub, Totally Stubby, NSSA và Virtual Links." },
    { day: 20, week: 3, tag: "CCNP", title: "Route Redistribution & Filtering", task: "Distribute-list, Prefix-list, Route-map và tránh Routing Loop." },
    { day: 21, week: 3, tag: "Lab", title: "Boss Tuần 3", task: "Kiểm tra toàn bộ Routing nâng cao." },

    { day: 22, week: 4, tag: "CCNP", title: "BGP Fundamentals (eBGP vs iBGP)", task: "AS Number, TCP port 179, Split Horizon iBGP, Next-Hop-Self." },
    { day: 23, week: 4, tag: "CCNP", title: "BGP Path Attributes (11 bước)", task: "Weight, Local Preference, AS-Path, Origin, MED." },
    { day: 24, week: 4, tag: "CCNP", title: "BGP Route Reflector & Peer Groups", task: "Giải quyết bài toán Full-Mesh iBGP bằng Route Reflector." },
    { day: 25, week: 4, tag: "CCNP", title: "VRF (Virtual Routing & Forwarding)", task: "Tách bảng định tuyến độc lập (VRF-Lite) và gán interface." },
    { day: 26, week: 4, tag: "CCNP", title: "GRE, IPsec & LISP", task: "Đóng gói tunnel, Tunnel Mode, LISP (RLOC vs EID)." },
    { day: 27, week: 4, tag: "CCNP", title: "VXLAN & Overlay Networks", task: "VNI 24-bit, VTEP, giải quyết giới hạn 4094 VLAN." },
    { day: 28, week: 4, tag: "Lab", title: "CLI Lab BGP & VRF", task: "Thực hành cấu hình BGP Neighbor trên CLI Simulator." },

    ...Array.from({ length: 32 }, (_, i) => {
      const d = 29 + i;
      const week = Math.ceil(d / 7);
      const topics = [
        ["SD-Access Architecture", "Underlay, Overlay (VXLAN), Control Plane (LISP), TrustSec (SGT)."],
        ["SD-WAN Architecture", "vManage, vSmart, vBond, vEdge/cEdge và TLOC."],
        ["Wireless Roaming & RRM", "L2 vs L3 Roaming, Mobility Anchor, Radio Resource Management."],
        ["Wireless Location & QoS", "EDCA, WMM, 802.11e và định vị RSSI."],
        ["Multicast cơ bản (IGMP & PIM)", "IGMPv2/v3, PIM Dense Mode vs Sparse Mode, Rendezvous Point."],
        ["QoS Architecture (DiffServ)", "DSCP EF (Voice), AF, CBWFQ, LLQ, WRED."],
        ["Boss Tuần 5", "Đấu Boss chủ đề SD-Access, SD-WAN & Multicast."],
        ["Network Assurance: SPAN, RSPAN, ERSPAN", "Mirror traffic cục bộ và qua mạng L3."],
        ["Flexible NetFlow & IP SLA", "Giám sát lưu lượng và đo độ trễ/jitter chủ động."],
        ["EEM (Embedded Event Manager)", "Tự động hóa phản ứng sự kiện ngay trên IOS bằng Applet."],
        ["Device Hardening & CoPP", "Control Plane Policing bảo vệ CPU Router khỏi DoS."],
        ["RESTCONF & NETCONF", "YANG data models, XML/JSON, port 830 (SSH) vs HTTPS 443."],
        ["Python Automation (Netmiko/Requests)", "Viết script cấu hình tự động và gọi API Cisco DNA Center."],
        ["Boss Tuần 6", "Đấu Boss Automation & Assurance."],
        ["Cloud Connectivity", "Direct Connect / ExpressRoute và SD-WAN Cloud OnRamp."],
        ["Virtualization (Type 1/2 Hypervisor, NFV)", "CSR1000v, Catalyst 8000v và container mạng."],
        ["Security: 802.1X, MAB, ISE", "Authentication, Authorization, Accounting trong mạng Campus."],
        ["MACsec (802.1AE)", "Mã hóa tầng Layer 2 giữa Switch-Switch và Host-Switch."],
        ["Ôn tập BGP Path Selection", "Thuộc lòng thứ tự Weight → Local Pref → Originate → AS-Path."],
        ["Ôn tập OSPF LSA 1-7", "Phân biệt LSA nào đi qua area nào."],
        ["Boss Tuần 7", "Kiểm tra tổng hợp ENCOR."],
        ["Luyện CLI Lab tổng hợp #1", "VLAN + Trunk + OSPF + BGP."],
        ["Luyện CLI Lab tổng hợp #2", "ACL + NAT + HSRP + VRF."],
        ["Ôn Flashcards CCNP", "Đưa toàn bộ thẻ CCNP về trạng thái Nhớ."],
        ["Troubleshooting Enterprise", "Phân tích packet drop trên CEF & CoPP."],
        ["Mock Exam ENCOR #1", "Đấu Boss liên hoàn không sai câu nào."],
        ["Mock Exam ENCOR #2", "Ôn các câu bẫy về LISP, VXLAN, SD-WAN."],
        ["Mock Exam ENCOR #3", "Rà soát Python/JSON/YANG/RESTCONF."],
        ["Tổng ôn Subnetting & IPv6", "Đạt combo x10 Subnetting Arena."],
        ["Tổng ôn Security & Wireless", "ISE, 802.1X, Roaming, CAPWAP."],
        ["Nghỉ ngơi nhẹ & Review thẻ khó", "Xem lại toàn bộ ghi chú trọng tâm."],
        ["Tốt nghiệp lộ trình CCNA + CCNP! 🏆", "Sẵn sàng chinh phục chứng chỉ thực tế."]
      ];
      return { day: d, week, tag: d >= 50 ? "Exam Prep" : "CCNP", title: topics[i][0], task: topics[i][1] };
    })
  ]
};

const CLI_MISSIONS = [
  {
    id: "vlan-access",
    tag: "CCNA",
    title: "Tạo VLAN 20 và gán port Gi0/1",
    desc: "Vào mode cấu hình, tạo VLAN 20 tên 'SALES', sau đó gán interface GigabitEthernet0/1 làm access port thuộc VLAN 20.",
    hint: "enable -> configure terminal -> vlan 20 -> name SALES -> exit -> interface gi0/1 -> switchport mode access -> switchport access vlan 20",
    device: "Switch",
    steps: [
      { prompt: "Switch>", expect: ["en", "enable"], nextPrompt: "Switch#", reply: "" },
      { prompt: "Switch#", expect: ["conf t", "configure terminal"], nextPrompt: "Switch(config)#", reply: "Enter configuration commands, one per line." },
      { prompt: "Switch(config)#", expect: ["vlan 20"], nextPrompt: "Switch(config-vlan)#", reply: "" },
      { prompt: "Switch(config-vlan)#", expect: ["name SALES", "name sales"], nextPrompt: "Switch(config-vlan)#", reply: "" },
      { prompt: "Switch(config-vlan)#", expect: ["exit"], nextPrompt: "Switch(config)#", reply: "" },
      { prompt: "Switch(config)#", expect: ["int gi0/1", "interface gi0/1", "interface gigabitethernet0/1"], nextPrompt: "Switch(config-if)#", reply: "" },
      { prompt: "Switch(config-if)#", expect: ["switchport mode access", "sw mode access"], nextPrompt: "Switch(config-if)#", reply: "" },
      { prompt: "Switch(config-if)#", expect: ["switchport access vlan 20", "sw access vlan 20"], nextPrompt: "Switch(config-if)#", reply: "✅ Hoàn tất! Port Gi0/1 đã thuộc VLAN 20 (SALES)." }
    ]
  },
  {
    id: "ospf-basic",
    tag: "CCNA",
    title: "Cấu hình OSPF Process 1 (Area 0)",
    desc: "Trên Router R1, bật OSPF process 1, đặt router-id 1.1.1.1 và quảng bá mạng 10.0.0.0/24 vào Area 0.",
    hint: "enable -> conf t -> router ospf 1 -> router-id 1.1.1.1 -> network 10.0.0.0 0.0.0.255 area 0",
    device: "R1",
    steps: [
      { prompt: "R1>", expect: ["en", "enable"], nextPrompt: "R1#", reply: "" },
      { prompt: "R1#", expect: ["conf t", "configure terminal"], nextPrompt: "R1(config)#", reply: "" },
      { prompt: "R1(config)#", expect: ["router ospf 1"], nextPrompt: "R1(config-router)#", reply: "" },
      { prompt: "R1(config-router)#", expect: ["router-id 1.1.1.1"], nextPrompt: "R1(config-router)#", reply: "" },
      { prompt: "R1(config-router)#", expect: ["network 10.0.0.0 0.0.0.255 area 0"], nextPrompt: "R1(config-router)#", reply: "✅ OSPF Area 0 đã kích hoạt cho mạng 10.0.0.0/24!" }
    ]
  },
  {
    id: "ssh-hardening",
    tag: "CCNA",
    title: "Bật SSH trên VTY lines",
    desc: "Trên R1, cấu hình domain-name 'lab.local', tạo RSA key 2048 bit, và chỉ cho phép SSH (không Telnet) trên line vty 0 4.",
    hint: "enable -> conf t -> ip domain-name lab.local -> crypto key generate rsa modulus 2048 -> line vty 0 4 -> transport input ssh",
    device: "R1",
    steps: [
      { prompt: "R1>", expect: ["en", "enable"], nextPrompt: "R1#", reply: "" },
      { prompt: "R1#", expect: ["conf t", "configure terminal"], nextPrompt: "R1(config)#", reply: "" },
      { prompt: "R1(config)#", expect: ["ip domain-name lab.local", "ip domain name lab.local"], nextPrompt: "R1(config)#", reply: "" },
      { prompt: "R1(config)#", expect: ["crypto key generate rsa modulus 2048"], nextPrompt: "R1(config)#", reply: "% Generating 2048 bit RSA keys... [OK]" },
      { prompt: "R1(config)#", expect: ["line vty 0 4"], nextPrompt: "R1(config-line)#", reply: "" },
      { prompt: "R1(config-line)#", expect: ["transport input ssh"], nextPrompt: "R1(config-line)#", reply: "✅ Đã bật SSH và khóa Telnet trên VTY 0-4!" }
    ]
  },
  {
    id: "bgp-neighbor",
    tag: "CCNP",
    title: "Thiết lập BGP Neighbor (eBGP)",
    desc: "Trên Router R1 (AS 65001), thiết lập neighbor 203.0.113.2 thuộc remote-as 65002 và quảng bá mạng 192.168.10.0/24.",
    hint: "enable -> conf t -> router bgp 65001 -> neighbor 203.0.113.2 remote-as 65002 -> network 192.168.10.0 mask 255.255.255.0",
    device: "R1",
    steps: [
      { prompt: "R1>", expect: ["en", "enable"], nextPrompt: "R1#", reply: "" },
      { prompt: "R1#", expect: ["conf t", "configure terminal"], nextPrompt: "R1(config)#", reply: "" },
      { prompt: "R1(config)#", expect: ["router bgp 65001"], nextPrompt: "R1(config-router)#", reply: "" },
      { prompt: "R1(config-router)#", expect: ["neighbor 203.0.113.2 remote-as 65002"], nextPrompt: "R1(config-router)#", reply: "" },
      { prompt: "R1(config-router)#", expect: ["network 192.168.10.0 mask 255.255.255.0"], nextPrompt: "R1(config-router)#", reply: "✅ BGP eBGP peer 203.0.113.2 đã được cấu hình!" }
    ]
  }
];

const FLASHCARDS = [
  { id: "fc1", cat: "CCNA", q: "Administrative Distance (AD) mặc định của OSPF, EIGRP, Static, eBGP?", a: "Connected: 0 | Static: 1 | eBGP: 20 | EIGRP: 90 | OSPF: 110 | iBGP: 200", code: "show ip route" },
  { id: "fc2", cat: "CCNA", q: "7 trạng thái thiết lập neighbor của OSPF theo thứ tự?", a: "Down → Init → 2-Way → ExStart → Exchange → Loading → Full", code: "show ip ospf neighbor" },
  { id: "fc3", cat: "CCNA", q: "LACP (802.3ad) dùng 2 chế độ nào để tạo EtherChannel?", a: "Active và Passive (ít nhất 1 bên phải là Active). PAgP của Cisco dùng Desirable / Auto.", code: "channel-group 1 mode active" },
  { id: "fc4", cat: "CCNA", q: "Cổng UDP của DHCP, TFTP, NTP, SNMP, CAPWAP?", a: "DHCP: 67/68 | TFTP: 69 | NTP: 123 | SNMP: 161/162 | CAPWAP: 5246/5247", code: "" },
  { id: "fc5", cat: "CCNA", q: "Địa chỉ Multicast IPv6 của All Nodes và All Routers?", a: "All Nodes: FF02::1 | All Routers: FF02::2 | OSPF Routers: FF02::5", code: "show ipv6 interface brief" },
  { id: "fc6", cat: "CCNP", q: "Thứ tự 4 thuộc tính BGP đầu tiên để chọn đường tốt nhất?", a: "1. Weight (cao nhất, local) → 2. Local Preference (cao nhất, toàn AS) → 3. Locally Originated → 4. AS-Path (ngắn nhất)", code: "show ip bgp" },
  { id: "fc7", cat: "CCNP", q: "2 bảng cốt lõi của CEF (Cisco Express Forwarding) là gì?", a: "FIB (Forwarding Information Base - copy từ Routing Table) và Adjacency Table (lưu thông tin Layer 2 rewrite/MAC).", code: "show ip cef" },
  { id: "fc8", cat: "CCNP", q: "Trong Cisco SD-Access, thành phần nào làm Control Plane và Data Plane?", a: "Control Plane: LISP (ánh xạ EID → RLOC) | Data Plane: VXLAN (đóng gói L2 over L3) | Policy: Cisco TrustSec (SGT).", code: "" },
  { id: "fc9", cat: "CCNP", q: "NETCONF và RESTCONF dùng cổng và định dạng dữ liệu nào?", a: "NETCONF: SSH port 830 (XML) | RESTCONF: HTTPS port 443 (JSON hoặc XML), mô hình dữ liệu YANG.", code: "" },
  { id: "fc10", cat: "CCNP", q: "Khác biệt giữa VRRP, HSRP và GLBP?", a: "HSRP/VRRP: 1 Active/Master转发, các con khác Standby. GLBP: Hỗ trợ Load Balancing đồng thời qua 1 AVG và nhiều AVF.", code: "" }
];

const BOSS_QUESTIONS = [
  {
    tag: "CCNA",
    q: "Một host có IP 172.16.35.140/26. Địa chỉ Broadcast của subnet chứa host này là gì?",
    options: ["172.16.35.159", "172.16.35.191", "172.16.35.255", "172.16.35.127"],
    answer: 1,
    explain: "/26 có Magic Number = 256 - 192 = 64. Các subnet là .0, .64, .128, .192. Host .140 nằm trong mạng 172.16.35.128/26, nên Broadcast là 191."
  },
  {
    tag: "CCNA",
    q: "Trên Switch Cisco, lệnh nào giúp port access chuyển thẳng sang trạng thái Forwarding và tự disable port nếu nhận được BPDU?",
    options: [
      "spanning-tree portfast & spanning-tree bpduguard enable",
      "spanning-tree rootguard & switchport port-security",
      "spanning-tree loopguard & spanning-tree guard root",
      "switchport mode trunk & spanning-tree portfast"
    ],
    answer: 0,
    explain: "PortFast bỏ qua Listening/Learning để vào Forwarding ngay; BPDU Guard đưa port vào err-disabled nếu nhận BPDU (chống cắm nhầm switch)."
  },
  {
    tag: "CCNA",
    q: "Router nhận cùng một prefix 10.10.0.0/16 từ OSPF (cost 10), EIGRP (metric 25600), và Static Route mặc định. Router sẽ cài route nào vào bảng định tuyến?",
    options: ["OSPF", "EIGRP", "Static Route", "Cài cả 3 để load balance"],
    answer: 2,
    explain: "Cùng prefix length (/16), Router chọn giao thức có Administrative Distance nhỏ nhất: Static (1) < EIGRP (90) < OSPF (110)."
  },
  {
    tag: "CCNP",
    q: "Trong BGP, thuộc tính nào chỉ có ý nghĩa cục bộ trên một Router (không quảng bá sang router BGP khác) và được kiểm tra đầu tiên?",
    options: ["Local Preference", "MED", "Weight", "AS-Path"],
    answer: 2,
    explain: "Weight là thuộc tính độc quyền của Cisco, chỉ tồn tại cục bộ trên Router đó và đứng đầu bảng tiêu chí chọn đường BGP."
  },
  {
    tag: "CCNP",
    q: "Tại sao trong iBGP cần cấu hình Full-Mesh hoặc dùng Route Reflector?",
    options: [
      "Vì iBGP không hỗ trợ TCP port 179",
      "Vì quy tắc iBGP Split Horizon không cho phép quảng bá route học từ iBGP peer này sang iBGP peer khác",
      "Để giảm giá trị Administrative Distance từ 200 xuống 20",
      "Để tự động kích hoạt CEF trên các interface"
    ],
    answer: 1,
    explain: "iBGP Split Horizon ngăn loop trong cùng AS bằng cách không chuyển tiếp route học từ một iBGP neighbor sang iBGP neighbor khác."
  },
  {
    tag: "CCNP",
    q: "Trong Cisco SD-WAN, thành phần nào đóng vai trò là Control Plane phân phối chính sách và thông tin định tuyến (OMP) tới các WAN Edge?",
    options: ["vBond", "vManage", "vSmart", "vCenter"],
    answer: 2,
    explain: "vSmart là Control Plane (OMP), vManage là Management Plane (GUI/API), còn vBond là Orchestration Plane."
  }
];
