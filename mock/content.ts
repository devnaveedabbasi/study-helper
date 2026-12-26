import type { LessonContent } from "./types";

/** Five sample lessons for "AWS Cloud Basics". Page numbers belong to a made-up sample book. */
export const LESSONS: LessonContent[] = [
  {
    id: "cloud",
    title: "What is the cloud?",
    summary: "Renting computers instead of buying them.",
    minutes: 5,
    pageStart: 4,
    pageEnd: 9,
    goal: {
      en: "Understand what the cloud is and why companies use it.",
      ur: "Samjho ke cloud kya hai aur companies isay kyun use karti hain.",
    },
    concept: [
      [
        {
          en: "The cloud means using someone else's computers over the internet. You do not buy the machine. You rent it.",
          ur: "Cloud ka matlab hai internet ke zariye kisi aur ke computers use karna. Aap machine khareedte nahi, kiraye par lete ho.",
        },
        {
          en: "AWS keeps these computers in large buildings called data centers. A group of data centers in one part of the world is called a Region.",
          ur: "AWS yeh computers bari buildings mein rakhta hai jinhein data center kehte hain. Duniya ke ek hisse ke data centers ke group ko Region kehte hain.",
        },
        {
          en: "You can start small, add more when you need it, and stop when you are done. This is called scaling.",
          ur: "Aap chote se shuru kar sakte ho, zaroorat par barha sakte ho, aur kaam khatam ho to band kar sakte ho. Isay scaling kehte hain.",
        },
      ],
      [
        {
          en: "Think about electricity. You do not build a power station at home. You plug in and pay for what you use. The cloud does the same with computers.",
          ur: "Bijli ka socho. Aap ghar mein power station nahi banate. Plug lagate ho aur jitna use karo utna bill dete ho. Cloud computers ke saath yahi karta hai.",
        },
        {
          en: "The computers sit in an AWS data center. You choose a Region, usually one close to your users, so your app feels fast.",
          ur: "Computers AWS ke data center mein hote hain. Aap Region chunte ho, aam tor par users ke qareeb wala, taake app tez chale.",
        },
        {
          en: "When more people visit, you add computers. When they leave, you remove them. That is scaling.",
          ur: "Zyada log aayein to computers barha do. Chale jayein to kam kar do. Yahi scaling hai.",
        },
      ],
    ],
    think: {
      en: "Your website gets many visitors only on Eid. Would you buy a big server for the whole year?",
      ur: "Aap ki website par sirf Eid par rush hota hai. Kya aap poore saal ke liye bara server khareedoge?",
    },
    examples: {
      cricket: {
        en: "A club does not build a stadium for one match. It books a ground for the day. The cloud is a ground you can book by the hour.",
        ur: "Club ek match ke liye stadium nahi banata. Ek din ke liye ground book karta hai. Cloud aisa ground hai jo ghante ke hisaab se book hota hai.",
      },
      gaming: {
        en: "In an online game, the match runs on the company's server, not on your PC. You connect and play. That server is the cloud.",
        ur: "Online game mein match company ke server par chalta hai, aap ke PC par nahi. Aap connect karke khelte ho. Wahi server cloud hai.",
      },
      cooking: {
        en: "For a wedding you rent big pots and return them. You do not buy them. The cloud rents you computers the same way.",
        ur: "Shaadi ke liye aap bari degein kiraye par lete ho aur wapas kar dete ho. Khareedte nahi. Cloud computers isi tarah kiraye par deta hai.",
      },
      business: {
        en: "A new shop rents space before buying a building. If sales grow, it rents more. The cloud lets a company do this with computers.",
        ur: "Nayi dukaan pehle jagah kiraye par leti hai, building nahi khareedti. Sales barhein to aur jagah le leti hai. Cloud mein computers ke saath yahi hota hai.",
      },
    },
    diagram: {
      type: "map",
      caption: { en: "Your request goes over the internet to a server in an AWS Region.", ur: "Aap ki request internet se AWS Region ke server tak jati hai." },
      height: 320,
      groups: [
        { label: "AWS Region", x: 340, y: 12, w: 328, h: 296 },
        { label: "Data center A", x: 420, y: 44, w: 226, h: 120 },
        { label: "Data center B", x: 420, y: 176, w: 226, h: 120 },
      ],
      nodes: [
        { id: "you", icon: "user", label: "You", note: { en: "Open an app", ur: "App kholte ho" }, x: 70, y: 160 },
        { id: "net", icon: "internet", label: "Internet", note: { en: "Carries it", ur: "Request le jata hai" }, x: 236, y: 160 },
        { id: "a", icon: "server", label: "Server", note: { en: "Replies", ur: "Jawab deta hai" }, x: 533, y: 110 },
        { id: "b", icon: "server", label: "Server", note: { en: "Added in a rush", ur: "Rush mein barhaya" }, x: 533, y: 242 },
      ],
      edges: [
        { from: "you", to: "net", bothWays: true },
        { from: "net", to: "a", bothWays: true },
        { from: "net", to: "b", bothWays: true },
      ],
    },
    trick: {
      en: "Cloud = rent, not buy.",
      ur: "Cloud = kiraya, khareedari nahi.",
    },
    notes: [
      { en: "The cloud is rented computers over the internet.", ur: "Cloud matlab internet par kiraye ke computers." },
      { en: "A Region is a group of data centers in one area.", ur: "Region ek ilaqe ke data centers ka group hai." },
      { en: "Scaling means adding or removing computers as needed.", ur: "Scaling matlab zaroorat ke mutabiq computers barhana ya kam karna." },
    ],
    deeper: {
      en: "Each Region has several Availability Zones. They are separate from each other, so if one has a problem, your app can keep running in another.",
      ur: "Har Region mein kai Availability Zones hote hain. Yeh ek doosre se alag hote hain, is liye ek mein masla ho to app doosre mein chalti reh sakti hai.",
    },
    ideas: [
      { term: "Renting", words: ["rent", "kiraya", "kiraye", "buy", "khareed"], meaning: { en: "You use computers without buying them.", ur: "Aap computers khareede baghair use karte ho." } },
      { term: "Region", words: ["region", "data center", "location", "ilaqa"], meaning: { en: "A Region is a group of data centers in one part of the world.", ur: "Region duniya ke ek hisse ke data centers ka group hai." } },
      { term: "Scaling", words: ["scal", "grow", "add more", "barha", "kam kar"], meaning: { en: "Scaling means adding or removing computers as you need them.", ur: "Scaling matlab zaroorat ke mutabiq computers barhana ya kam karna." } },
    ],
    quiz: [
      {
        id: "cloud-1", topic: "Cloud basics",
        question: { en: "What does using the cloud mean?", ur: "Cloud use karne ka kya matlab hai?" },
        options: [
          { en: "Buying your own server", ur: "Apna server khareedna" },
          { en: "Renting computers over the internet", ur: "Internet par computers kiraye par lena" },
          { en: "Saving files on a USB", ur: "Files USB mein save karna" },
        ],
        correct: 1,
        reason: { en: "You rent computers and reach them over the internet.", ur: "Aap computers kiraye par lete ho aur internet se use karte ho." },
      },
      {
        id: "cloud-2", topic: "Regions",
        question: { en: "What is an AWS Region?", ur: "AWS Region kya hai?" },
        options: [
          { en: "A group of data centers in one area", ur: "Ek ilaqe ke data centers ka group" },
          { en: "A single computer", ur: "Sirf ek computer" },
          { en: "A type of password", ur: "Password ki ek qism" },
        ],
        correct: 0,
        reason: { en: "A Region is a place in the world where AWS has a group of data centers.", ur: "Region duniya ki woh jagah hai jahan AWS ke data centers ka group hai." },
      },
      {
        id: "cloud-3", topic: "Scaling",
        question: { en: "More visitors come on Eid. What should you do?", ur: "Eid par zyada visitors aate hain. Kya karna chahiye?" },
        options: [
          { en: "Close the website", ur: "Website band kar do" },
          { en: "Buy a server for the whole year", ur: "Poore saal ke liye server khareed lo" },
          { en: "Add computers, then remove them later", ur: "Computers barhao, baad mein kam kar do" },
        ],
        correct: 2,
        reason: { en: "Scaling lets you add computers only for the busy days.", ur: "Scaling se aap sirf rush ke dinon mein computers barha sakte ho." },
      },
    ],
  },
  {
    id: "ec2",
    title: "EC2: your virtual server",
    summary: "Start, stop and choose a computer in the cloud.",
    minutes: 6,
    pageStart: 10,
    pageEnd: 17,
    goal: {
      en: "Know what an EC2 instance is and when to stop or terminate it.",
      ur: "Jano ke EC2 instance kya hai aur isay kab stop ya terminate karna hai.",
    },
    concept: [
      [
        {
          en: "EC2 is the AWS service that gives you a virtual server. One running server is called an instance.",
          ur: "EC2 AWS ki woh service hai jo aap ko virtual server deti hai. Ek chalte hue server ko instance kehte hain.",
        },
        {
          en: "To launch one, you pick an AMI and an instance type. The AMI is the starting setup, such as Linux. The type decides how much CPU and memory you get.",
          ur: "Launch karne ke liye AMI aur instance type chunte ho. AMI shuruaati setup hai, jaise Linux. Type batata hai ke CPU aur memory kitni milegi.",
        },
        {
          en: "Stop turns the server off, and you can start it again. Terminate deletes it for good.",
          ur: "Stop server ko band karta hai aur aap dobara chala sakte ho. Terminate usay hamesha ke liye delete kar deta hai.",
        },
      ],
      [
        {
          en: "Imagine a laptop you can use only through the internet. That is an EC2 instance: a full computer, but inside AWS.",
          ur: "Aisa laptop socho jo sirf internet se use hota hai. Yahi EC2 instance hai: poora computer, lekin AWS ke andar.",
        },
        {
          en: "Before it starts, you answer two questions. What should be installed? That is the AMI. How strong should it be? That is the instance type.",
          ur: "Shuru karne se pehle do sawal hain. Andar kya install ho? Yeh AMI hai. Kitna taqatwar ho? Yeh instance type hai.",
        },
        {
          en: "Stop is like shutting the laptop down. Terminate is like throwing it away.",
          ur: "Stop aisa hai jaise laptop shut down karna. Terminate aisa hai jaise usay phenk dena.",
        },
      ],
    ],
    think: {
      en: "You finished today's practice but need the server tomorrow. Stop or terminate?",
      ur: "Aaj ki practice khatam, lekin server kal bhi chahiye. Stop ya terminate?",
    },
    examples: {
      cricket: {
        en: "The AMI is the kit bag you arrive with. The instance type is the player's strength. Stop is the tea break. Terminate is retirement.",
        ur: "AMI woh kit bag hai jo aap saath laate ho. Instance type player ki taqat hai. Stop tea break hai. Terminate retirement hai.",
      },
      gaming: {
        en: "The AMI is your saved loadout. The instance type is your PC's power. Stop is pause. Terminate is deleting the character.",
        ur: "AMI aap ka saved loadout hai. Instance type PC ki power hai. Stop pause hai. Terminate character delete karna hai.",
      },
      cooking: {
        en: "The AMI is a ready spice mix. The instance type is the size of the stove. Stop turns off the flame. Terminate gives the stove away.",
        ur: "AMI tayyar masala hai. Instance type chulhe ka size hai. Stop aanch band karna hai. Terminate chulha hi de dena hai.",
      },
      business: {
        en: "The AMI is a shop that comes with shelves ready. The instance type is the shop's size. Stop is closing for the night. Terminate is ending the lease.",
        ur: "AMI aisi dukaan hai jis mein shelves pehle se lagi hon. Instance type dukaan ka size hai. Stop raat ko band karna hai. Terminate lease khatam karna hai.",
      },
    },
    diagram: {
      type: "map",
      caption: { en: "The AMI and type create an instance. Stop can be undone. Terminate cannot.", ur: "AMI aur type se instance banta hai. Stop ke baad dobara chalta hai. Terminate ke baad nahi." },
      height: 300,
      groups: [{ label: "EC2", x: 232, y: 12, w: 436, h: 276 }],
      nodes: [
        { id: "ami", icon: "image", label: "AMI", note: { en: "Linux, software", ur: "Linux, software" }, x: 74, y: 84 },
        { id: "type", icon: "cpu", label: "Instance type", note: { en: "CPU, memory", ur: "CPU, memory" }, x: 74, y: 216 },
        { id: "run", icon: "server", label: "Instance", note: { en: "Running", ur: "Chal raha hai" }, x: 322, y: 150 },
        { id: "stop", icon: "pause", label: "Stopped", note: { en: "Can start again", ur: "Dobara chalega" }, x: 582, y: 84 },
        { id: "end", icon: "trash", label: "Terminated", note: { en: "Deleted", ur: "Delete ho gaya" }, x: 582, y: 222 },
      ],
      edges: [
        { from: "ami", to: "run" },
        { from: "type", to: "run" },
        { from: "run", to: "stop", label: "Stop / Start", bothWays: true },
        { from: "run", to: "end", label: "Terminate" },
      ],
    },
    trick: {
      en: "Stop = sleep. Terminate = the end.",
      ur: "Stop = neend. Terminate = khatam.",
    },
    notes: [
      { en: "An instance is one virtual server.", ur: "Instance ek virtual server hai." },
      { en: "The AMI is the setup. The type is the power.", ur: "AMI setup hai. Type power hai." },
      { en: "Stop can be undone. Terminate cannot.", ur: "Stop ke baad dobara chala sakte ho. Terminate ke baad nahi." },
    ],
    deeper: {
      en: "A stopped instance has no compute charge, but its attached EBS storage still costs money. Check for unused disks after practice.",
      ur: "Stopped instance ka compute charge nahi hota, lekin us ke saath lagi EBS storage ka kharcha chalta rehta hai. Practice ke baad unused disks check karo.",
    },
    ideas: [
      { term: "Instance", words: ["instance", "server", "computer"], meaning: { en: "An instance is one virtual server in EC2.", ur: "Instance EC2 mein ek virtual server hai." } },
      { term: "AMI", words: ["ami", "image", "setup", "linux", "install"], meaning: { en: "An AMI is the starting setup, such as the operating system.", ur: "AMI shuruaati setup hai, jaise operating system." } },
      { term: "Stop and terminate", words: ["stop", "terminat", "delete", "band"], meaning: { en: "Stop turns it off for now. Terminate deletes it.", ur: "Stop abhi ke liye band karta hai. Terminate delete kar deta hai." } },
    ],
    quiz: [
      {
        id: "ec2-1", topic: "EC2 instances",
        question: { en: "What is an EC2 instance?", ur: "EC2 instance kya hai?" },
        options: [
          { en: "A virtual server", ur: "Virtual server" },
          { en: "A storage folder", ur: "Storage folder" },
          { en: "A monthly bill", ur: "Mahine ka bill" },
        ],
        correct: 0,
        reason: { en: "EC2 gives you servers. Each one is an instance.", ur: "EC2 servers deta hai. Har server ek instance hai." },
      },
      {
        id: "ec2-2", topic: "AMI",
        question: { en: "What does the AMI decide?", ur: "AMI kya tay karta hai?" },
        options: [
          { en: "The price of the internet", ur: "Internet ki qeemat" },
          { en: "The starting setup, such as Linux", ur: "Shuruaati setup, jaise Linux" },
          { en: "Who can visit the server", ur: "Server par kaun aa sakta hai" },
        ],
        correct: 1,
        reason: { en: "The AMI is the image your server starts from.", ur: "AMI woh image hai jis se server shuru hota hai." },
      },
      {
        id: "ec2-3", topic: "Instance types",
        question: { en: "You need more memory. What do you change?", ur: "Zyada memory chahiye. Kya badloge?" },
        options: [
          { en: "The server's name", ur: "Server ka naam" },
          { en: "The Region", ur: "Region" },
          { en: "The instance type", ur: "Instance type" },
        ],
        correct: 2,
        reason: { en: "The instance type sets the CPU and memory.", ur: "Instance type CPU aur memory tay karta hai." },
      },
      {
        id: "ec2-4", topic: "Stop and terminate",
        question: { en: "You need the same server tomorrow. What do you do today?", ur: "Kal yahi server chahiye. Aaj kya karoge?" },
        options: [
          { en: "Terminate it", ur: "Terminate" },
          { en: "Stop it", ur: "Stop" },
          { en: "Delete your account", ur: "Account delete" },
        ],
        correct: 1,
        reason: { en: "Stop keeps the server so you can start it again.", ur: "Stop se server mehfooz rehta hai aur dobara chal sakta hai." },
      },
    ],
  },
  {
    id: "security",
    title: "Security groups",
    summary: "Decide who can reach your server.",
    minutes: 5,
    pageStart: 18,
    pageEnd: 24,
    goal: {
      en: "Understand how a security group controls traffic to a server.",
      ur: "Samjho ke security group server ka traffic kaise control karta hai.",
    },
    concept: [
      [
        {
          en: "A security group is a firewall around your instance. It checks traffic before it reaches the server.",
          ur: "Security group aap ke instance ke gird firewall hai. Yeh traffic ko server tak pohanchne se pehle check karta hai.",
        },
        {
          en: "You write inbound rules that say what may come in. Each rule has a port and a source. Port 443 is for HTTPS websites, and port 22 is for SSH.",
          ur: "Aap inbound rules likhte ho jo batate hain ke kya andar aa sakta hai. Har rule mein port aur source hota hai. Port 443 HTTPS websites ke liye hai, aur port 22 SSH ke liye.",
        },
        {
          en: "If no rule allows it, the traffic is blocked.",
          ur: "Agar koi rule ijazat na de to traffic block ho jata hai.",
        },
      ],
      [
        {
          en: "Your server has many doors, called ports. A security group is the guard who holds the guest list.",
          ur: "Server ke bohat se darwaze hote hain jinhein port kehte hain. Security group woh guard hai jis ke paas guest list hai.",
        },
        {
          en: "Each line on the list is an inbound rule: which door, and who may use it. For example, port 443 for everyone, port 22 only for you.",
          ur: "List ki har line ek inbound rule hai: kaunsa darwaza, aur kaun use kar sakta hai. Misaal: port 443 sab ke liye, port 22 sirf aap ke liye.",
        },
        {
          en: "If a guest is not on the list, the guard does not let them in.",
          ur: "Jo list mein nahi, guard usay andar nahi aane deta.",
        },
      ],
    ],
    think: {
      en: "Should port 22 be open to the whole world, or only to you?",
      ur: "Port 22 poori duniya ke liye khula ho ya sirf aap ke liye?",
    },
    examples: {
      cricket: {
        en: "At a stadium, the guard checks your ticket and gate number. The gate is the port. The ticket check is the rule. No ticket, no entry.",
        ur: "Stadium mein guard ticket aur gate number check karta hai. Gate port hai. Ticket check rule hai. Ticket nahi to entry nahi.",
      },
      gaming: {
        en: "A private lobby lets in only invited players. The invite list is your inbound rule. Everyone else is kept out.",
        ur: "Private lobby mein sirf invited players aate hain. Invite list aap ka inbound rule hai. Baqi sab bahar rehte hain.",
      },
      cooking: {
        en: "In a restaurant, guests use the front door and only staff use the kitchen door. Doors are ports. The rule says who may use each one.",
        ur: "Restaurant mein mehmaan samne ke darwaze se aate hain aur kitchen ka darwaza sirf staff ka hai. Darwaze ports hain. Rule batata hai kaun kahan se aaye.",
      },
      business: {
        en: "Customers may enter the shop, but only you enter the store room. A security group sets the same rule for each port.",
        ur: "Customers dukaan mein aa sakte hain, lekin store room mein sirf aap. Security group har port ke liye yahi rule lagata hai.",
      },
    },
    diagram: {
      type: "map",
      caption: { en: "Only traffic that matches a rule reaches the server.", ur: "Sirf rule se milta hua traffic server tak pohanchta hai." },
      height: 340,
      groups: [{ label: "AWS", x: 300, y: 12, w: 368, h: 316 }],
      nodes: [
        { id: "visitor", icon: "user", label: "Visitor", note: { en: "Opens website", ur: "Website kholta hai" }, x: 74, y: 62 },
        { id: "you", icon: "user", label: "You", note: { en: "Your IP address", ur: "Aap ka IP" }, x: 74, y: 170 },
        { id: "bad", icon: "stranger", label: "Stranger", note: { en: "Unknown IP", ur: "Anjaan IP" }, x: 74, y: 278 },
        { id: "sg", icon: "shield", label: "Security group", note: { en: "Checks rules", ur: "Rules check karta hai" }, x: 384, y: 170 },
        { id: "ec2", icon: "server", label: "Instance", note: { en: "Safe inside", ur: "Andar mehfooz" }, x: 590, y: 170 },
      ],
      edges: [
        { from: "visitor", to: "sg", label: "443 HTTPS" },
        { from: "you", to: "sg", label: "22 SSH" },
        { from: "bad", to: "sg", label: "22 SSH", blocked: true },
        { from: "sg", to: "ec2" },
      ],
    },
    trick: {
      en: "No rule, no entry.",
      ur: "Rule nahi, to entry nahi.",
    },
    notes: [
      { en: "A security group is a firewall for an instance.", ur: "Security group instance ka firewall hai." },
      { en: "An inbound rule has a port and a source.", ur: "Inbound rule mein port aur source hota hai." },
      { en: "Keep port 22 open only to your own IP address.", ur: "Port 22 sirf apne IP address ke liye kholo." },
    ],
    deeper: {
      en: "Security groups are stateful. If a request is allowed in, its reply is allowed out automatically, without a separate rule.",
      ur: "Security groups stateful hote hain. Request andar aane di gayi to us ka jawab khud bahar ja sakta hai, alag rule nahi chahiye.",
    },
    ideas: [
      { term: "Firewall", words: ["firewall", "guard", "protect", "block", "hifazat"], meaning: { en: "It checks traffic before it reaches the server.", ur: "Yeh traffic ko server tak pohanchne se pehle check karta hai." } },
      { term: "Port", words: ["port", "door", "gate", "443", "22", "darwaz"], meaning: { en: "A port is like a numbered door on the server.", ur: "Port server ka number wala darwaza hai." } },
      { term: "Inbound rule", words: ["rule", "inbound", "allow", "source", "ijazat"], meaning: { en: "An inbound rule says what traffic may come in and from where.", ur: "Inbound rule batata hai ke kaunsa traffic kahan se andar aa sakta hai." } },
    ],
    quiz: [
      {
        id: "security-1", topic: "Security groups",
        question: { en: "What is a security group?", ur: "Security group kya hai?" },
        options: [
          { en: "A team of people", ur: "Logon ki team" },
          { en: "A firewall for your instance", ur: "Instance ka firewall" },
          { en: "A backup of your files", ur: "Files ka backup" },
        ],
        correct: 1,
        reason: { en: "It checks traffic before it reaches the instance.", ur: "Yeh traffic ko instance se pehle check karta hai." },
      },
      {
        id: "security-2", topic: "Ports",
        question: { en: "Which port is used for HTTPS websites?", ur: "HTTPS websites kaunsa port use karti hain?" },
        options: [
          { en: "Port 22", ur: "Port 22" },
          { en: "Port 443", ur: "Port 443" },
          { en: "Port 5", ur: "Port 5" },
        ],
        correct: 1,
        reason: { en: "HTTPS uses 443. Port 22 is for SSH.", ur: "HTTPS 443 use karta hai. Port 22 SSH ke liye hai." },
      },
      {
        id: "security-3", topic: "Inbound rules",
        question: { en: "No rule allows a request. What happens?", ur: "Koi rule request ki ijazat nahi deta. Kya hoga?" },
        options: [
          { en: "It is blocked", ur: "Block ho jayegi" },
          { en: "It is allowed", ur: "Allow ho jayegi" },
          { en: "The server is deleted", ur: "Server delete ho jayega" },
        ],
        correct: 0,
        reason: { en: "Traffic needs a rule that allows it.", ur: "Traffic ko ijazat dene wala rule chahiye." },
      },
    ],
  },
  {
    id: "s3",
    title: "S3: storing files",
    summary: "Buckets, objects and private files.",
    minutes: 5,
    pageStart: 25,
    pageEnd: 31,
    goal: {
      en: "Know how S3 stores files and how to keep them private.",
      ur: "Jano ke S3 files kaise rakhta hai aur unhein private kaise rakhna hai.",
    },
    concept: [
      [
        {
          en: "S3 is the AWS service for storing files. You can keep photos, videos, backups and documents in it.",
          ur: "S3 files rakhne ki AWS service hai. Is mein photos, videos, backups aur documents rakh sakte ho.",
        },
        {
          en: "You first create a bucket. A file inside it is called an object. Every object has a key, which is its name in the bucket.",
          ur: "Pehle aap bucket banate ho. Us ke andar ki file ko object kehte hain. Har object ki ek key hoti hai, yani bucket mein us ka naam.",
        },
        {
          en: "New buckets are private by default. Make a file public only when everyone should see it.",
          ur: "Naye buckets default mein private hote hain. File tab hi public karo jab woh sab ko dikhani ho.",
        },
      ],
      [
        {
          en: "S3 is like a very large online cupboard. Each bucket is one cupboard with your label on it.",
          ur: "S3 ek bohat bari online almari jaisa hai. Har bucket aap ke label wali ek almari hai.",
        },
        {
          en: "Each file you put in is an object. Its key, such as photos/eid.jpg, tells you where to find it.",
          ur: "Jo file aap rakhte ho woh object hai. Us ki key, jaise photos/eid.jpg, batati hai ke woh kahan milegi.",
        },
        {
          en: "The cupboard is locked by default. Only people you allow can open it.",
          ur: "Almari default mein lock hoti hai. Sirf woh khol sakta hai jisay aap ijazat do.",
        },
      ],
    ],
    think: {
      en: "Which should be public: your website logo or your customers' ID cards?",
      ur: "Kya public hona chahiye: website ka logo ya customers ke ID cards?",
    },
    examples: {
      cricket: {
        en: "A bucket is the locker room. Each bag inside is an object. The name tag on the bag is the key.",
        ur: "Bucket locker room hai. Andar har bag ek object hai. Bag par laga name tag key hai.",
      },
      gaming: {
        en: "A bucket is your inventory. Each item is an object, and the item name is its key.",
        ur: "Bucket aap ki inventory hai. Har item ek object hai, aur item ka naam us ki key hai.",
      },
      cooking: {
        en: "A bucket is the pantry. Each jar is an object. The label on the jar is the key.",
        ur: "Bucket pantry hai. Har jar ek object hai. Jar ka label us ki key hai.",
      },
      business: {
        en: "A bucket is a filing cabinet. Each invoice is an object. The invoice number is the key.",
        ur: "Bucket filing cabinet hai. Har invoice ek object hai. Invoice number us ki key hai.",
      },
    },
    diagram: {
      type: "map",
      caption: { en: "Files are objects in a private bucket. Only allowed people can open them.", ur: "Files private bucket mein objects hain. Sirf ijazat wale log khol sakte hain." },
      height: 300,
      groups: [{ label: "Bucket: my-photos", x: 480, y: 12, w: 188, h: 276 }],
      nodes: [
        { id: "you", icon: "user", label: "You", note: { en: "Have permission", ur: "Ijazat hai" }, x: 74, y: 84 },
        { id: "bad", icon: "stranger", label: "Stranger", note: { en: "No permission", ur: "Ijazat nahi" }, x: 74, y: 216 },
        { id: "lock", icon: "lock", label: "Access check", note: { en: "Private by default", ur: "Default mein private" }, x: 330, y: 150 },
        { id: "one", icon: "file", label: "Object", note: { en: "2026/eid.jpg", ur: "2026/eid.jpg" }, x: 574, y: 90 },
        { id: "two", icon: "file", label: "Object", note: { en: "2026/trip.mp4", ur: "2026/trip.mp4" }, x: 574, y: 218 },
      ],
      edges: [
        { from: "you", to: "lock", label: "Allowed" },
        { from: "bad", to: "lock", label: "Blocked", blocked: true },
        { from: "lock", to: "one" },
        { from: "lock", to: "two" },
      ],
    },
    trick: {
      en: "Bucket holds, object is held, key finds it.",
      ur: "Bucket rakhta hai, object rakha jata hai, key dhoondti hai.",
    },
    notes: [
      { en: "S3 stores files as objects in buckets.", ur: "S3 files ko buckets mein objects ki tarah rakhta hai." },
      { en: "The key is the object's name.", ur: "Key object ka naam hai." },
      { en: "Keep buckets private unless there is a clear reason.", ur: "Buckets private rakho jab tak koi saaf wajah na ho." },
    ],
    deeper: {
      en: "S3 has storage classes. Files you open rarely can move to a cheaper class, but reading them may cost more or take longer.",
      ur: "S3 mein storage classes hoti hain. Kam khulne wali files saste class mein ja sakti hain, lekin unhein parhna mehnga ya slow ho sakta hai.",
    },
    ideas: [
      { term: "Bucket", words: ["bucket", "container", "almari"], meaning: { en: "A bucket is the container that holds your files.", ur: "Bucket woh container hai jis mein files hoti hain." } },
      { term: "Object and key", words: ["object", "key", "file"], meaning: { en: "A file in S3 is an object. Its key is its name.", ur: "S3 mein file ko object kehte hain. Key us ka naam hai." } },
      { term: "Private by default", words: ["private", "public", "lock", "ijazat"], meaning: { en: "New buckets are private until you allow access.", ur: "Naye buckets private hote hain jab tak aap ijazat na do." } },
    ],
    quiz: [
      {
        id: "s3-1", topic: "S3 basics",
        question: { en: "What is S3 used for?", ur: "S3 kis kaam aata hai?" },
        options: [
          { en: "Storing files", ur: "Files rakhne ke" },
          { en: "Running servers", ur: "Servers chalane ke" },
          { en: "Writing code", ur: "Code likhne ke" },
        ],
        correct: 0,
        reason: { en: "S3 stores files. EC2 runs servers.", ur: "S3 files rakhta hai. EC2 servers chalata hai." },
      },
      {
        id: "s3-2", topic: "Buckets and objects",
        question: { en: "What is a file inside a bucket called?", ur: "Bucket ke andar ki file ko kya kehte hain?" },
        options: [
          { en: "An instance", ur: "Instance" },
          { en: "A port", ur: "Port" },
          { en: "An object", ur: "Object" },
        ],
        correct: 2,
        reason: { en: "Files are objects, and each one has a key.", ur: "Files objects hain, aur har ek ki key hoti hai." },
      },
      {
        id: "s3-3", topic: "Private files",
        question: { en: "Who can open files in a new bucket?", ur: "Naye bucket ki files kaun khol sakta hai?" },
        options: [
          { en: "Everyone on the internet", ur: "Internet par sab" },
          { en: "Only people with permission", ur: "Sirf jinhein ijazat ho" },
          { en: "Nobody, ever", ur: "Kabhi koi nahi" },
        ],
        correct: 1,
        reason: { en: "New buckets are private by default.", ur: "Naye buckets default mein private hote hain." },
      },
    ],
  },
  {
    id: "billing",
    title: "Paying for what you use",
    summary: "Pricing choices and avoiding surprise bills.",
    minutes: 6,
    pageStart: 32,
    pageEnd: 38,
    goal: {
      en: "Compare the main ways to pay and avoid a surprise bill.",
      ur: "Payment ke bare tareeqe compare karo aur achanak bill se bacho.",
    },
    concept: [
      [
        {
          en: "With On-Demand, you pay for the time your server runs. There is no long promise. It is simple, but often costs the most.",
          ur: "On-Demand mein aap utna dete ho jitni dair server chale. Koi lamba wada nahi. Aasaan hai, lekin aksar sab se mehnga hota hai.",
        },
        {
          en: "With Savings Plans, you promise to use a certain amount for one or three years and get a lower price.",
          ur: "Savings Plans mein aap ek ya teen saal tak ek khaas had tak use karne ka wada karte ho, aur qeemat kam hoti hai.",
        },
        {
          en: "Spot uses spare AWS computers at a big discount, but AWS can take them back. Set a budget alert so you know early if costs rise.",
          ur: "Spot AWS ke khali computers bari discount par deta hai, lekin AWS unhein wapas le sakta hai. Budget alert lagao taake kharcha barhe to jaldi pata chale.",
        },
      ],
      [
        {
          en: "There are three common ways to pay. On-Demand is like a taxi: use it now, pay for that ride.",
          ur: "Payment ke teen aam tareeqe hain. On-Demand taxi jaisa hai: abhi use karo, usi ride ke paise do.",
        },
        {
          en: "Savings Plans are like a yearly pass: you promise to keep using it, so each ride costs less.",
          ur: "Savings Plans saalana pass jaisa hai: aap use karte rehne ka wada karte ho, is liye har ride sasti parti hai.",
        },
        {
          en: "Spot is like a cheap standby seat: a great price, but you may lose it. A budget alert warns you when spending goes up.",
          ur: "Spot saste standby seat jaisa hai: qeemat achi, lekin seat ja sakti hai. Budget alert kharcha barhne par khabar deta hai.",
        },
      ],
    ],
    think: {
      en: "Your job can stop and continue later. Which option could save the most?",
      ur: "Aap ka kaam ruk kar baad mein chal sakta hai. Kaunsa option sab se zyada bachat dega?",
    },
    examples: {
      cricket: {
        en: "On-Demand is a match-day ticket. Savings Plans are a season pass. Spot is a cheap last-minute seat you may have to give up.",
        ur: "On-Demand match day ka ticket hai. Savings Plans season pass hai. Spot aakhri waqt ka sasta seat hai jo chorna par sakta hai.",
      },
      gaming: {
        en: "On-Demand is paying per hour at a gaming cafe. Savings Plans are a yearly membership. Spot is a cheap empty PC until someone books it.",
        ur: "On-Demand gaming cafe mein ghante ke paise dena hai. Savings Plans saalana membership hai. Spot sasta khali PC hai jab tak koi book na kar le.",
      },
      cooking: {
        en: "On-Demand is ordering one meal. Savings Plans are a yearly tiffin deal. Spot is the evening discount, only while food is left.",
        ur: "On-Demand ek khana order karna hai. Savings Plans saal bhar ka tiffin hai. Spot shaam ka discount hai, jab tak khana bacha ho.",
      },
      business: {
        en: "On-Demand is daily rent. Savings Plans are a yearly contract with a discount. Spot is a cheap empty stall you may have to leave.",
        ur: "On-Demand rozana kiraya hai. Savings Plans discount wala saalana contract hai. Spot sasta khali stall hai jo chorna par sakta hai.",
      },
    },
    diagram: {
      type: "bars",
      caption: {
        en: "Lowest possible cost compared with On-Demand. AWS says savings can reach 72% and 90%. Yours may be smaller.",
        ur: "On-Demand ke muqable mein kam se kam kharcha. AWS ke mutabiq bachat 72% aur 90% tak ho sakti hai. Aap ki bachat kam bhi ho sakti hai.",
      },
      bars: [
        { label: "On-Demand", value: 100, note: { en: "Full price", ur: "Poori qeemat" } },
        { label: "Savings Plans", value: 28, note: { en: "Save up to 72%", ur: "72% tak bachat" } },
        { label: "Spot", value: 10, note: { en: "Save up to 90%", ur: "90% tak bachat" } },
      ],
    },
    trick: {
      en: "Now = On-Demand. Promise = Savings Plans. Spare = Spot.",
      ur: "Abhi = On-Demand. Wada = Savings Plans. Khali = Spot.",
    },
    notes: [
      { en: "On-Demand is flexible, with no long promise.", ur: "On-Demand flexible hai, lamba wada nahi." },
      { en: "Savings Plans lower the price if you commit.", ur: "Savings Plans wada karne par qeemat kam karte hain." },
      { en: "Spot is cheap but can be taken back.", ur: "Spot sasta hai lekin wapas liya ja sakta hai." },
    ],
    deeper: {
      en: "A budget alert only tells you about spending. It does not stop your servers by itself, so clean up what you no longer use.",
      ur: "Budget alert sirf kharche ki khabar deta hai. Yeh khud servers band nahi karta, is liye jo use nahi ho raha usay saaf karo.",
    },
    ideas: [
      { term: "On-Demand", words: ["on-demand", "on demand", "hour", "ghant"], meaning: { en: "Pay for the time you use, with no long promise.", ur: "Jitna use karo utna do, lamba wada nahi." } },
      { term: "Savings Plans", words: ["saving", "commit", "promise", "wada", "year", "saal"], meaning: { en: "Promise steady use for a lower price.", ur: "Musalsal use ka wada karo aur kam qeemat lo." } },
      { term: "Spot", words: ["spot", "spare", "discount", "khali", "sasta"], meaning: { en: "Use spare computers cheaply, but AWS can take them back.", ur: "Khali computers saste milte hain, lekin AWS wapas le sakta hai." } },
    ],
    quiz: [
      {
        id: "billing-1", topic: "On-Demand",
        question: { en: "You need a server for two hours today. What fits best?", ur: "Aaj do ghante ke liye server chahiye. Kya behtar hai?" },
        options: [
          { en: "A three-year promise", ur: "Teen saal ka wada" },
          { en: "On-Demand", ur: "On-Demand" },
          { en: "Buying a server", ur: "Server khareedna" },
        ],
        correct: 1,
        reason: { en: "On-Demand has no long promise, so it fits short work.", ur: "On-Demand mein lamba wada nahi, is liye chote kaam ke liye theek hai." },
      },
      {
        id: "billing-2", topic: "Spot",
        question: { en: "What is the risk with Spot?", ur: "Spot ka risk kya hai?" },
        options: [
          { en: "AWS can take the computer back", ur: "AWS computer wapas le sakta hai" },
          { en: "It always costs the most", ur: "Yeh hamesha sab se mehnga hota hai" },
          { en: "It needs a three-year promise", ur: "Is mein teen saal ka wada hota hai" },
        ],
        correct: 0,
        reason: { en: "Spot uses spare computers. AWS may need them again.", ur: "Spot khali computers hain. AWS ko dobara zaroorat par sakti hai." },
      },
      {
        id: "billing-3", topic: "Budget alerts",
        question: { en: "What does a budget alert do?", ur: "Budget alert kya karta hai?" },
        options: [
          { en: "Pays your bill", ur: "Bill ada karta hai" },
          { en: "Deletes your servers", ur: "Servers delete karta hai" },
          { en: "Warns you about spending", ur: "Kharche ki khabar deta hai" },
        ],
        correct: 2,
        reason: { en: "It warns you, so you can act early.", ur: "Yeh khabar deta hai taake aap waqt par qadam uthao." },
      },
    ],
  },
];

export const lessonContent = (id: string) => LESSONS.find((l) => l.id === id) ?? LESSONS[0];
