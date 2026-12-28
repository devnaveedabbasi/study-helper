import type { AiLesson, ConceptStep, Text } from "@/shared/lesson-schema";

/** Hand-written lessons. Used by tests and by the example on the home page. */
type Sample = { title: string; summary: string; otherConcept: ConceptStep[]; cricket: Text; lesson: AiLesson };

export const SAMPLES: Sample[] = [
  {
    "title": "What is the cloud?",
    "summary": "Renting computers instead of buying them.",
    "otherConcept": [
      {
        "title": "",
        "code": "",
        "en": "Think about electricity. You do not build a power station at home. You plug in and pay for what you use. The cloud does the same with computers.",
        "ur": "Bijli ka socho. Aap ghar mein power station nahi banate. Plug lagate ho aur jitna use karo utna bill dete ho. Cloud computers ke saath yahi karta hai."
      },
      {
        "title": "",
        "code": "",
        "en": "The computers sit in an AWS data center. You choose a Region, usually one close to your users, so your app feels fast.",
        "ur": "Computers AWS ke data center mein hote hain. Aap Region chunte ho, aam tor par users ke qareeb wala, taake app tez chale."
      },
      {
        "title": "",
        "code": "",
        "en": "When more people visit, you add computers. When they leave, you remove them. That is scaling.",
        "ur": "Zyada log aayein to computers barha do. Chale jayein to kam kar do. Yahi scaling hai."
      }
    ],
    "cricket": {
      "en": "A club does not build a stadium for one match. It books a ground for the day. The cloud is a ground you can book by the hour.",
      "ur": "Club ek match ke liye stadium nahi banata. Ek din ke liye ground book karta hai. Cloud aisa ground hai jo ghante ke hisaab se book hota hai."
    },
    "lesson": {
      "minutes": 5,
      "goal": {
        "en": "Understand what the cloud is and why companies use it.",
        "ur": "Samjho ke cloud kya hai aur companies isay kyun use karti hain."
      },
      "concept": [
        {
          "title": "",
          "code": "",
          "en": "The cloud means using someone else's computers over the internet. You do not buy the machine. You rent it.",
          "ur": "Cloud ka matlab hai internet ke zariye kisi aur ke computers use karna. Aap machine khareedte nahi, kiraye par lete ho."
        },
        {
          "title": "",
          "code": "",
          "en": "AWS keeps these computers in large buildings called data centers. A group of data centers in one part of the world is called a Region.",
          "ur": "AWS yeh computers bari buildings mein rakhta hai jinhein data center kehte hain. Duniya ke ek hisse ke data centers ke group ko Region kehte hain."
        },
        {
          "title": "",
          "code": "",
          "en": "You can start small, add more when you need it, and stop when you are done. This is called scaling.",
          "ur": "Aap chote se shuru kar sakte ho, zaroorat par barha sakte ho, aur kaam khatam ho to band kar sakte ho. Isay scaling kehte hain."
        }
      ],
      "think": {
        "en": "Your website gets many visitors only on Eid. Would you buy a big server for the whole year?",
        "ur": "Aap ki website par sirf Eid par rush hota hai. Kya aap poore saal ke liye bara server khareedoge?"
      },
      "example": {
        "en": "A new shop rents space before buying a building. If sales grow, it rents more. The cloud lets a company do this with computers.",
        "ur": "Nayi dukaan pehle jagah kiraye par leti hai, building nahi khareedti. Sales barhein to aur jagah le leti hai. Cloud mein computers ke saath yahi hota hai."
      },
      "exampleUsesInterest": false,
      "diagram": {
        "type": "map",
        "caption": {
          "en": "Your request goes over the internet to a server in an AWS Region.",
          "ur": "Aap ki request internet se AWS Region ke server tak jati hai."
        },
        "nodes": [
          {
            "id": "you",
            "icon": "user",
            "label": "You",
            "note": {
              "en": "Open an app",
              "ur": "App kholte ho"
            },
            "column": 0,
            "group": ""
          },
          {
            "id": "net",
            "icon": "internet",
            "label": "Internet",
            "note": {
              "en": "Carries it",
              "ur": "Request le jata hai"
            },
            "column": 1,
            "group": ""
          },
          {
            "id": "a",
            "icon": "server",
            "label": "Server",
            "note": {
              "en": "Replies",
              "ur": "Jawab deta hai"
            },
            "column": 2,
            "group": "Data center A"
          },
          {
            "id": "b",
            "icon": "server",
            "label": "Server",
            "note": {
              "en": "Added in a rush",
              "ur": "Rush mein barhaya"
            },
            "column": 2,
            "group": "Data center B"
          }
        ],
        "edges": [
          {
            "from": "you",
            "to": "net",
            "label": "",
            "blocked": false,
            "bothWays": true
          },
          {
            "from": "net",
            "to": "a",
            "label": "",
            "blocked": false,
            "bothWays": true
          },
          {
            "from": "net",
            "to": "b",
            "label": "",
            "blocked": false,
            "bothWays": true
          }
        ],
        "bars": []
      },
      "trick": {
        "en": "Cloud = rent, not buy.",
        "ur": "Cloud = kiraya, khareedari nahi."
      },
      "notes": [
        {
          "en": "The cloud is rented computers over the internet.",
          "ur": "Cloud matlab internet par kiraye ke computers."
        },
        {
          "en": "A Region is a group of data centers in one area.",
          "ur": "Region ek ilaqe ke data centers ka group hai."
        },
        {
          "en": "Scaling means adding or removing computers as needed.",
          "ur": "Scaling matlab zaroorat ke mutabiq computers barhana ya kam karna."
        }
      ],
      "deeper": {
        "en": "Each Region has several Availability Zones. They are separate from each other, so if one has a problem, your app can keep running in another.",
        "ur": "Har Region mein kai Availability Zones hote hain. Yeh ek doosre se alag hote hain, is liye ek mein masla ho to app doosre mein chalti reh sakti hai."
      },
      "ideas": [
        {
          "term": "Renting",
          "meaning": {
            "en": "You use computers without buying them.",
            "ur": "Aap computers khareede baghair use karte ho."
          }
        },
        {
          "term": "Region",
          "meaning": {
            "en": "A Region is a group of data centers in one part of the world.",
            "ur": "Region duniya ke ek hisse ke data centers ka group hai."
          }
        },
        {
          "term": "Scaling",
          "meaning": {
            "en": "Scaling means adding or removing computers as you need them.",
            "ur": "Scaling matlab zaroorat ke mutabiq computers barhana ya kam karna."
          }
        }
      ],
      "interview": [
        {
          "question": {
            "en": "Why do companies move to the cloud?",
            "ur": "Companies cloud par kyun jati hain?"
          },
          "answer": {
            "en": "They pay for what they use, grow quickly, and do not have to buy or look after hardware.",
            "ur": "Jitna use karein utna dete hain, jaldi barh sakte hain, aur hardware khareedna ya sambhalna nahi parta."
          }
        },
        {
          "question": {
            "en": "How do you choose a Region?",
            "ur": "Region kaise chunte ho?"
          },
          "answer": {
            "en": "Check distance to users, data laws, price, and whether the services you need are available there.",
            "ur": "Users se faasla, data ke qanoon, qeemat, aur zaroori services wahan hain ya nahi, yeh dekho."
          }
        }
      ],
      "quiz": [
        {
          "topic": "Cloud basics",
          "question": {
            "en": "What does using the cloud mean?",
            "ur": "Cloud use karne ka kya matlab hai?"
          },
          "options": [
            {
              "en": "Buying your own server",
              "ur": "Apna server khareedna"
            },
            {
              "en": "Renting computers over the internet",
              "ur": "Internet par computers kiraye par lena"
            },
            {
              "en": "Saving files on a USB",
              "ur": "Files USB mein save karna"
            }
          ],
          "correct": 1,
          "reason": {
            "en": "You rent computers and reach them over the internet.",
            "ur": "Aap computers kiraye par lete ho aur internet se use karte ho."
          }
        },
        {
          "topic": "Regions",
          "question": {
            "en": "What is an AWS Region?",
            "ur": "AWS Region kya hai?"
          },
          "options": [
            {
              "en": "A group of data centers in one area",
              "ur": "Ek ilaqe ke data centers ka group"
            },
            {
              "en": "A single computer",
              "ur": "Sirf ek computer"
            },
            {
              "en": "A type of password",
              "ur": "Password ki ek qism"
            }
          ],
          "correct": 0,
          "reason": {
            "en": "A Region is a place in the world where AWS has a group of data centers.",
            "ur": "Region duniya ki woh jagah hai jahan AWS ke data centers ka group hai."
          }
        },
        {
          "topic": "Scaling",
          "question": {
            "en": "More visitors come on Eid. What should you do?",
            "ur": "Eid par zyada visitors aate hain. Kya karna chahiye?"
          },
          "options": [
            {
              "en": "Close the website",
              "ur": "Website band kar do"
            },
            {
              "en": "Buy a server for the whole year",
              "ur": "Poore saal ke liye server khareed lo"
            },
            {
              "en": "Add computers, then remove them later",
              "ur": "Computers barhao, baad mein kam kar do"
            }
          ],
          "correct": 2,
          "reason": {
            "en": "Scaling lets you add computers only for the busy days.",
            "ur": "Scaling se aap sirf rush ke dinon mein computers barha sakte ho."
          }
        }
      ],
      "photoTitle": ""
    }
  },
  {
    "title": "EC2: your virtual server",
    "summary": "Start, stop and choose a computer in the cloud.",
    "otherConcept": [
      {
        "title": "",
        "code": "",
        "en": "Imagine a laptop you can use only through the internet. That is an EC2 instance: a full computer, but inside AWS.",
        "ur": "Aisa laptop socho jo sirf internet se use hota hai. Yahi EC2 instance hai: poora computer, lekin AWS ke andar."
      },
      {
        "title": "",
        "code": "",
        "en": "Before it starts, you answer two questions. What should be installed? That is the AMI. How strong should it be? That is the instance type.",
        "ur": "Shuru karne se pehle do sawal hain. Andar kya install ho? Yeh AMI hai. Kitna taqatwar ho? Yeh instance type hai."
      },
      {
        "title": "",
        "code": "",
        "en": "Stop is like shutting the laptop down. Terminate is like throwing it away.",
        "ur": "Stop aisa hai jaise laptop shut down karna. Terminate aisa hai jaise usay phenk dena."
      }
    ],
    "cricket": {
      "en": "The AMI is the kit bag you arrive with. The instance type is the player's strength. Stop is the tea break. Terminate is retirement.",
      "ur": "AMI woh kit bag hai jo aap saath laate ho. Instance type player ki taqat hai. Stop tea break hai. Terminate retirement hai."
    },
    "lesson": {
      "minutes": 6,
      "goal": {
        "en": "Know what an EC2 instance is and when to stop or terminate it.",
        "ur": "Jano ke EC2 instance kya hai aur isay kab stop ya terminate karna hai."
      },
      "concept": [
        {
          "title": "What is EC2?",
          "code": "aws ec2 describe-instances",
          "en": "EC2 is the AWS service that gives you a virtual server. One running server is called an instance.",
          "ur": "EC2 AWS ki woh service hai jo aap ko virtual server deti hai. Ek chalte hue server ko instance kehte hain."
        },
        {
          "title": "",
          "code": "",
          "en": "To launch one, you pick an AMI and an instance type. The AMI is the starting setup, such as Linux. The type decides how much CPU and memory you get.",
          "ur": "Launch karne ke liye AMI aur instance type chunte ho. AMI shuruaati setup hai, jaise Linux. Type batata hai ke CPU aur memory kitni milegi."
        },
        {
          "title": "",
          "code": "",
          "en": "Stop turns the server off, and you can start it again. Terminate deletes it for good.",
          "ur": "Stop server ko band karta hai aur aap dobara chala sakte ho. Terminate usay hamesha ke liye delete kar deta hai."
        }
      ],
      "think": {
        "en": "You finished today's practice but need the server tomorrow. Stop or terminate?",
        "ur": "Aaj ki practice khatam, lekin server kal bhi chahiye. Stop ya terminate?"
      },
      "example": {
        "en": "The AMI is a shop that comes with shelves ready. The instance type is the shop's size. Stop is closing for the night. Terminate is ending the lease.",
        "ur": "AMI aisi dukaan hai jis mein shelves pehle se lagi hon. Instance type dukaan ka size hai. Stop raat ko band karna hai. Terminate lease khatam karna hai."
      },
      "exampleUsesInterest": false,
      "diagram": {
        "type": "map",
        "caption": {
          "en": "The AMI and type create an instance. Stop can be undone. Terminate cannot.",
          "ur": "AMI aur type se instance banta hai. Stop ke baad dobara chalta hai. Terminate ke baad nahi."
        },
        "nodes": [
          {
            "id": "ami",
            "icon": "image",
            "label": "AMI",
            "note": {
              "en": "Linux, software",
              "ur": "Linux, software"
            },
            "column": 0,
            "group": ""
          },
          {
            "id": "type",
            "icon": "cpu",
            "label": "Instance type",
            "note": {
              "en": "CPU, memory",
              "ur": "CPU, memory"
            },
            "column": 0,
            "group": ""
          },
          {
            "id": "run",
            "icon": "server",
            "label": "Instance",
            "note": {
              "en": "Running",
              "ur": "Chal raha hai"
            },
            "column": 1,
            "group": ""
          },
          {
            "id": "stop",
            "icon": "pause",
            "label": "Stopped",
            "note": {
              "en": "Can start again",
              "ur": "Dobara chalega"
            },
            "column": 2,
            "group": ""
          },
          {
            "id": "end",
            "icon": "trash",
            "label": "Terminated",
            "note": {
              "en": "Deleted",
              "ur": "Delete ho gaya"
            },
            "column": 2,
            "group": ""
          }
        ],
        "edges": [
          {
            "from": "ami",
            "to": "run",
            "label": "",
            "blocked": false,
            "bothWays": false
          },
          {
            "from": "type",
            "to": "run",
            "label": "",
            "blocked": false,
            "bothWays": false
          },
          {
            "from": "run",
            "to": "stop",
            "label": "Stop / Start",
            "blocked": false,
            "bothWays": true
          },
          {
            "from": "run",
            "to": "end",
            "label": "Terminate",
            "blocked": false,
            "bothWays": false
          }
        ],
        "bars": []
      },
      "trick": {
        "en": "Stop = sleep. Terminate = the end.",
        "ur": "Stop = neend. Terminate = khatam."
      },
      "notes": [
        {
          "en": "An instance is one virtual server.",
          "ur": "Instance ek virtual server hai."
        },
        {
          "en": "The AMI is the setup. The type is the power.",
          "ur": "AMI setup hai. Type power hai."
        },
        {
          "en": "Stop can be undone. Terminate cannot.",
          "ur": "Stop ke baad dobara chala sakte ho. Terminate ke baad nahi."
        }
      ],
      "deeper": {
        "en": "A stopped instance has no compute charge, but its attached EBS storage still costs money. Check for unused disks after practice.",
        "ur": "Stopped instance ka compute charge nahi hota, lekin us ke saath lagi EBS storage ka kharcha chalta rehta hai. Practice ke baad unused disks check karo."
      },
      "ideas": [
        {
          "term": "Instance",
          "meaning": {
            "en": "An instance is one virtual server in EC2.",
            "ur": "Instance EC2 mein ek virtual server hai."
          }
        },
        {
          "term": "AMI",
          "meaning": {
            "en": "An AMI is the starting setup, such as the operating system.",
            "ur": "AMI shuruaati setup hai, jaise operating system."
          }
        },
        {
          "term": "Stop and terminate",
          "meaning": {
            "en": "Stop turns it off for now. Terminate deletes it.",
            "ur": "Stop abhi ke liye band karta hai. Terminate delete kar deta hai."
          }
        }
      ],
      "interview": [
        {
          "question": {
            "en": "What is the difference between stop and terminate?",
            "ur": "Stop aur terminate mein kya farq hai?"
          },
          "answer": {
            "en": "A stopped instance can start again. A terminated instance is deleted for good.",
            "ur": "Stopped instance dobara chal sakta hai. Terminated instance hamesha ke liye delete ho jata hai."
          }
        },
        {
          "question": {
            "en": "What is an AMI?",
            "ur": "AMI kya hai?"
          },
          "answer": {
            "en": "A template with the operating system and software used to launch an instance.",
            "ur": "Operating system aur software wala template jis se instance launch hota hai."
          }
        }
      ],
      "quiz": [
        {
          "topic": "EC2 instances",
          "question": {
            "en": "What is an EC2 instance?",
            "ur": "EC2 instance kya hai?"
          },
          "options": [
            {
              "en": "A virtual server",
              "ur": "Virtual server"
            },
            {
              "en": "A storage folder",
              "ur": "Storage folder"
            },
            {
              "en": "A monthly bill",
              "ur": "Mahine ka bill"
            }
          ],
          "correct": 0,
          "reason": {
            "en": "EC2 gives you servers. Each one is an instance.",
            "ur": "EC2 servers deta hai. Har server ek instance hai."
          }
        },
        {
          "topic": "AMI",
          "question": {
            "en": "What does the AMI decide?",
            "ur": "AMI kya tay karta hai?"
          },
          "options": [
            {
              "en": "The price of the internet",
              "ur": "Internet ki qeemat"
            },
            {
              "en": "The starting setup, such as Linux",
              "ur": "Shuruaati setup, jaise Linux"
            },
            {
              "en": "Who can visit the server",
              "ur": "Server par kaun aa sakta hai"
            }
          ],
          "correct": 1,
          "reason": {
            "en": "The AMI is the image your server starts from.",
            "ur": "AMI woh image hai jis se server shuru hota hai."
          }
        },
        {
          "topic": "Instance types",
          "question": {
            "en": "You need more memory. What do you change?",
            "ur": "Zyada memory chahiye. Kya badloge?"
          },
          "options": [
            {
              "en": "The server's name",
              "ur": "Server ka naam"
            },
            {
              "en": "The Region",
              "ur": "Region"
            },
            {
              "en": "The instance type",
              "ur": "Instance type"
            }
          ],
          "correct": 2,
          "reason": {
            "en": "The instance type sets the CPU and memory.",
            "ur": "Instance type CPU aur memory tay karta hai."
          }
        },
        {
          "topic": "Stop and terminate",
          "question": {
            "en": "You need the same server tomorrow. What do you do today?",
            "ur": "Kal yahi server chahiye. Aaj kya karoge?"
          },
          "options": [
            {
              "en": "Terminate it",
              "ur": "Terminate"
            },
            {
              "en": "Stop it",
              "ur": "Stop"
            },
            {
              "en": "Delete your account",
              "ur": "Account delete"
            }
          ],
          "correct": 1,
          "reason": {
            "en": "Stop keeps the server so you can start it again.",
            "ur": "Stop se server mehfooz rehta hai aur dobara chal sakta hai."
          }
        }
      ],
      "photoTitle": ""
    }
  },
  {
    "title": "Security groups",
    "summary": "Decide who can reach your server.",
    "otherConcept": [
      {
        "title": "",
        "code": "",
        "en": "Your server has many doors, called ports. A security group is the guard who holds the guest list.",
        "ur": "Server ke bohat se darwaze hote hain jinhein port kehte hain. Security group woh guard hai jis ke paas guest list hai."
      },
      {
        "title": "",
        "code": "",
        "en": "Each line on the list is an inbound rule: which door, and who may use it. For example, port 443 for everyone, port 22 only for you.",
        "ur": "List ki har line ek inbound rule hai: kaunsa darwaza, aur kaun use kar sakta hai. Misaal: port 443 sab ke liye, port 22 sirf aap ke liye."
      },
      {
        "title": "",
        "code": "",
        "en": "If a guest is not on the list, the guard does not let them in.",
        "ur": "Jo list mein nahi, guard usay andar nahi aane deta."
      }
    ],
    "cricket": {
      "en": "At a stadium, the guard checks your ticket and gate number. The gate is the port. The ticket check is the rule. No ticket, no entry.",
      "ur": "Stadium mein guard ticket aur gate number check karta hai. Gate port hai. Ticket check rule hai. Ticket nahi to entry nahi."
    },
    "lesson": {
      "minutes": 5,
      "goal": {
        "en": "Understand how a security group controls traffic to a server.",
        "ur": "Samjho ke security group server ka traffic kaise control karta hai."
      },
      "concept": [
        {
          "title": "",
          "code": "",
          "en": "A security group is a firewall around your instance. It checks traffic before it reaches the server.",
          "ur": "Security group aap ke instance ke gird firewall hai. Yeh traffic ko server tak pohanchne se pehle check karta hai."
        },
        {
          "title": "",
          "code": "",
          "en": "You write inbound rules that say what may come in. Each rule has a port and a source. Port 443 is for HTTPS websites, and port 22 is for SSH.",
          "ur": "Aap inbound rules likhte ho jo batate hain ke kya andar aa sakta hai. Har rule mein port aur source hota hai. Port 443 HTTPS websites ke liye hai, aur port 22 SSH ke liye."
        },
        {
          "title": "",
          "code": "",
          "en": "If no rule allows it, the traffic is blocked.",
          "ur": "Agar koi rule ijazat na de to traffic block ho jata hai."
        }
      ],
      "think": {
        "en": "Should port 22 be open to the whole world, or only to you?",
        "ur": "Port 22 poori duniya ke liye khula ho ya sirf aap ke liye?"
      },
      "example": {
        "en": "Customers may enter the shop, but only you enter the store room. A security group sets the same rule for each port.",
        "ur": "Customers dukaan mein aa sakte hain, lekin store room mein sirf aap. Security group har port ke liye yahi rule lagata hai."
      },
      "exampleUsesInterest": false,
      "diagram": {
        "type": "map",
        "caption": {
          "en": "Only traffic that matches a rule reaches the server.",
          "ur": "Sirf rule se milta hua traffic server tak pohanchta hai."
        },
        "nodes": [
          {
            "id": "visitor",
            "icon": "user",
            "label": "Visitor",
            "note": {
              "en": "Opens website",
              "ur": "Website kholta hai"
            },
            "column": 0,
            "group": ""
          },
          {
            "id": "you",
            "icon": "user",
            "label": "You",
            "note": {
              "en": "Your IP address",
              "ur": "Aap ka IP"
            },
            "column": 0,
            "group": ""
          },
          {
            "id": "bad",
            "icon": "stranger",
            "label": "Stranger",
            "note": {
              "en": "Unknown IP",
              "ur": "Anjaan IP"
            },
            "column": 0,
            "group": ""
          },
          {
            "id": "sg",
            "icon": "shield",
            "label": "Security group",
            "note": {
              "en": "Checks rules",
              "ur": "Rules check karta hai"
            },
            "column": 1,
            "group": ""
          },
          {
            "id": "ec2",
            "icon": "server",
            "label": "Instance",
            "note": {
              "en": "Safe inside",
              "ur": "Andar mehfooz"
            },
            "column": 2,
            "group": ""
          }
        ],
        "edges": [
          {
            "from": "visitor",
            "to": "sg",
            "label": "443 HTTPS",
            "blocked": false,
            "bothWays": false
          },
          {
            "from": "you",
            "to": "sg",
            "label": "22 SSH",
            "blocked": false,
            "bothWays": false
          },
          {
            "from": "bad",
            "to": "sg",
            "label": "22 SSH",
            "blocked": true,
            "bothWays": false
          },
          {
            "from": "sg",
            "to": "ec2",
            "label": "",
            "blocked": false,
            "bothWays": false
          }
        ],
        "bars": []
      },
      "trick": {
        "en": "No rule, no entry.",
        "ur": "Rule nahi, to entry nahi."
      },
      "notes": [
        {
          "en": "A security group is a firewall for an instance.",
          "ur": "Security group instance ka firewall hai."
        },
        {
          "en": "An inbound rule has a port and a source.",
          "ur": "Inbound rule mein port aur source hota hai."
        },
        {
          "en": "Keep port 22 open only to your own IP address.",
          "ur": "Port 22 sirf apne IP address ke liye kholo."
        }
      ],
      "deeper": {
        "en": "Security groups are stateful. If a request is allowed in, its reply is allowed out automatically, without a separate rule.",
        "ur": "Security groups stateful hote hain. Request andar aane di gayi to us ka jawab khud bahar ja sakta hai, alag rule nahi chahiye."
      },
      "ideas": [
        {
          "term": "Firewall",
          "meaning": {
            "en": "It checks traffic before it reaches the server.",
            "ur": "Yeh traffic ko server tak pohanchne se pehle check karta hai."
          }
        },
        {
          "term": "Port",
          "meaning": {
            "en": "A port is like a numbered door on the server.",
            "ur": "Port server ka number wala darwaza hai."
          }
        },
        {
          "term": "Inbound rule",
          "meaning": {
            "en": "An inbound rule says what traffic may come in and from where.",
            "ur": "Inbound rule batata hai ke kaunsa traffic kahan se andar aa sakta hai."
          }
        }
      ],
      "interview": [
        {
          "question": {
            "en": "What does stateful mean for a security group?",
            "ur": "Security group ke liye stateful ka kya matlab hai?"
          },
          "answer": {
            "en": "If a request is allowed in, its reply can leave without a separate rule.",
            "ur": "Request andar aane di gayi to us ka jawab alag rule ke baghair bahar ja sakta hai."
          }
        },
        {
          "question": {
            "en": "How would you protect SSH access?",
            "ur": "SSH access ko kaise mehfooz karoge?"
          },
          "answer": {
            "en": "Allow port 22 only from a trusted IP address, never from everywhere.",
            "ur": "Port 22 sirf bharose wale IP address ke liye kholo, sab ke liye kabhi nahi."
          }
        }
      ],
      "quiz": [
        {
          "topic": "Security groups",
          "question": {
            "en": "What is a security group?",
            "ur": "Security group kya hai?"
          },
          "options": [
            {
              "en": "A team of people",
              "ur": "Logon ki team"
            },
            {
              "en": "A firewall for your instance",
              "ur": "Instance ka firewall"
            },
            {
              "en": "A backup of your files",
              "ur": "Files ka backup"
            }
          ],
          "correct": 1,
          "reason": {
            "en": "It checks traffic before it reaches the instance.",
            "ur": "Yeh traffic ko instance se pehle check karta hai."
          }
        },
        {
          "topic": "Ports",
          "question": {
            "en": "Which port is used for HTTPS websites?",
            "ur": "HTTPS websites kaunsa port use karti hain?"
          },
          "options": [
            {
              "en": "Port 22",
              "ur": "Port 22"
            },
            {
              "en": "Port 443",
              "ur": "Port 443"
            },
            {
              "en": "Port 5",
              "ur": "Port 5"
            }
          ],
          "correct": 1,
          "reason": {
            "en": "HTTPS uses 443. Port 22 is for SSH.",
            "ur": "HTTPS 443 use karta hai. Port 22 SSH ke liye hai."
          }
        },
        {
          "topic": "Inbound rules",
          "question": {
            "en": "No rule allows a request. What happens?",
            "ur": "Koi rule request ki ijazat nahi deta. Kya hoga?"
          },
          "options": [
            {
              "en": "It is blocked",
              "ur": "Block ho jayegi"
            },
            {
              "en": "It is allowed",
              "ur": "Allow ho jayegi"
            },
            {
              "en": "The server is deleted",
              "ur": "Server delete ho jayega"
            }
          ],
          "correct": 0,
          "reason": {
            "en": "Traffic needs a rule that allows it.",
            "ur": "Traffic ko ijazat dene wala rule chahiye."
          }
        }
      ],
      "photoTitle": ""
    }
  },
  {
    "title": "S3: storing files",
    "summary": "Buckets, objects and private files.",
    "otherConcept": [
      {
        "title": "",
        "code": "",
        "en": "S3 is like a very large online cupboard. Each bucket is one cupboard with your label on it.",
        "ur": "S3 ek bohat bari online almari jaisa hai. Har bucket aap ke label wali ek almari hai."
      },
      {
        "title": "",
        "code": "",
        "en": "Each file you put in is an object. Its key, such as photos/eid.jpg, tells you where to find it.",
        "ur": "Jo file aap rakhte ho woh object hai. Us ki key, jaise photos/eid.jpg, batati hai ke woh kahan milegi."
      },
      {
        "title": "",
        "code": "",
        "en": "The cupboard is locked by default. Only people you allow can open it.",
        "ur": "Almari default mein lock hoti hai. Sirf woh khol sakta hai jisay aap ijazat do."
      }
    ],
    "cricket": {
      "en": "A bucket is the locker room. Each bag inside is an object. The name tag on the bag is the key.",
      "ur": "Bucket locker room hai. Andar har bag ek object hai. Bag par laga name tag key hai."
    },
    "lesson": {
      "minutes": 5,
      "goal": {
        "en": "Know how S3 stores files and how to keep them private.",
        "ur": "Jano ke S3 files kaise rakhta hai aur unhein private kaise rakhna hai."
      },
      "concept": [
        {
          "title": "",
          "code": "",
          "en": "S3 is the AWS service for storing files. You can keep photos, videos, backups and documents in it.",
          "ur": "S3 files rakhne ki AWS service hai. Is mein photos, videos, backups aur documents rakh sakte ho."
        },
        {
          "title": "",
          "code": "",
          "en": "You first create a bucket. A file inside it is called an object. Every object has a key, which is its name in the bucket.",
          "ur": "Pehle aap bucket banate ho. Us ke andar ki file ko object kehte hain. Har object ki ek key hoti hai, yani bucket mein us ka naam."
        },
        {
          "title": "",
          "code": "",
          "en": "New buckets are private by default. Make a file public only when everyone should see it.",
          "ur": "Naye buckets default mein private hote hain. File tab hi public karo jab woh sab ko dikhani ho."
        }
      ],
      "think": {
        "en": "Which should be public: your website logo or your customers' ID cards?",
        "ur": "Kya public hona chahiye: website ka logo ya customers ke ID cards?"
      },
      "example": {
        "en": "A bucket is a filing cabinet. Each invoice is an object. The invoice number is the key.",
        "ur": "Bucket filing cabinet hai. Har invoice ek object hai. Invoice number us ki key hai."
      },
      "exampleUsesInterest": false,
      "diagram": {
        "type": "map",
        "caption": {
          "en": "Files are objects in a private bucket. Only allowed people can open them.",
          "ur": "Files private bucket mein objects hain. Sirf ijazat wale log khol sakte hain."
        },
        "nodes": [
          {
            "id": "you",
            "icon": "user",
            "label": "You",
            "note": {
              "en": "Have permission",
              "ur": "Ijazat hai"
            },
            "column": 0,
            "group": ""
          },
          {
            "id": "bad",
            "icon": "stranger",
            "label": "Stranger",
            "note": {
              "en": "No permission",
              "ur": "Ijazat nahi"
            },
            "column": 0,
            "group": ""
          },
          {
            "id": "lock",
            "icon": "lock",
            "label": "Access check",
            "note": {
              "en": "Private by default",
              "ur": "Default mein private"
            },
            "column": 1,
            "group": ""
          },
          {
            "id": "one",
            "icon": "file",
            "label": "Object",
            "note": {
              "en": "2026/eid.jpg",
              "ur": "2026/eid.jpg"
            },
            "column": 2,
            "group": "Bucket: my-photos"
          },
          {
            "id": "two",
            "icon": "file",
            "label": "Object",
            "note": {
              "en": "2026/trip.mp4",
              "ur": "2026/trip.mp4"
            },
            "column": 2,
            "group": "Bucket: my-photos"
          }
        ],
        "edges": [
          {
            "from": "you",
            "to": "lock",
            "label": "Allowed",
            "blocked": false,
            "bothWays": false
          },
          {
            "from": "bad",
            "to": "lock",
            "label": "Blocked",
            "blocked": true,
            "bothWays": false
          },
          {
            "from": "lock",
            "to": "one",
            "label": "",
            "blocked": false,
            "bothWays": false
          },
          {
            "from": "lock",
            "to": "two",
            "label": "",
            "blocked": false,
            "bothWays": false
          }
        ],
        "bars": []
      },
      "trick": {
        "en": "Bucket holds, object is held, key finds it.",
        "ur": "Bucket rakhta hai, object rakha jata hai, key dhoondti hai."
      },
      "notes": [
        {
          "en": "S3 stores files as objects in buckets.",
          "ur": "S3 files ko buckets mein objects ki tarah rakhta hai."
        },
        {
          "en": "The key is the object's name.",
          "ur": "Key object ka naam hai."
        },
        {
          "en": "Keep buckets private unless there is a clear reason.",
          "ur": "Buckets private rakho jab tak koi saaf wajah na ho."
        }
      ],
      "deeper": {
        "en": "S3 has storage classes. Files you open rarely can move to a cheaper class, but reading them may cost more or take longer.",
        "ur": "S3 mein storage classes hoti hain. Kam khulne wali files saste class mein ja sakti hain, lekin unhein parhna mehnga ya slow ho sakta hai."
      },
      "ideas": [
        {
          "term": "Bucket",
          "meaning": {
            "en": "A bucket is the container that holds your files.",
            "ur": "Bucket woh container hai jis mein files hoti hain."
          }
        },
        {
          "term": "Object and key",
          "meaning": {
            "en": "A file in S3 is an object. Its key is its name.",
            "ur": "S3 mein file ko object kehte hain. Key us ka naam hai."
          }
        },
        {
          "term": "Private by default",
          "meaning": {
            "en": "New buckets are private until you allow access.",
            "ur": "Naye buckets private hote hain jab tak aap ijazat na do."
          }
        }
      ],
      "interview": [
        {
          "question": {
            "en": "What is the difference between S3 and EC2?",
            "ur": "S3 aur EC2 mein kya farq hai?"
          },
          "answer": {
            "en": "S3 stores files as objects. EC2 gives you virtual servers to run programs.",
            "ur": "S3 files ko objects ki tarah rakhta hai. EC2 programs chalane ke liye virtual servers deta hai."
          }
        },
        {
          "question": {
            "en": "How do you keep a bucket safe?",
            "ur": "Bucket ko mehfooz kaise rakhte ho?"
          },
          "answer": {
            "en": "Keep public access blocked and give each user only the permissions they need.",
            "ur": "Public access block rakho aur har user ko sirf zaroori permissions do."
          }
        }
      ],
      "quiz": [
        {
          "topic": "S3 basics",
          "question": {
            "en": "What is S3 used for?",
            "ur": "S3 kis kaam aata hai?"
          },
          "options": [
            {
              "en": "Storing files",
              "ur": "Files rakhne ke"
            },
            {
              "en": "Running servers",
              "ur": "Servers chalane ke"
            },
            {
              "en": "Writing code",
              "ur": "Code likhne ke"
            }
          ],
          "correct": 0,
          "reason": {
            "en": "S3 stores files. EC2 runs servers.",
            "ur": "S3 files rakhta hai. EC2 servers chalata hai."
          }
        },
        {
          "topic": "Buckets and objects",
          "question": {
            "en": "What is a file inside a bucket called?",
            "ur": "Bucket ke andar ki file ko kya kehte hain?"
          },
          "options": [
            {
              "en": "An instance",
              "ur": "Instance"
            },
            {
              "en": "A port",
              "ur": "Port"
            },
            {
              "en": "An object",
              "ur": "Object"
            }
          ],
          "correct": 2,
          "reason": {
            "en": "Files are objects, and each one has a key.",
            "ur": "Files objects hain, aur har ek ki key hoti hai."
          }
        },
        {
          "topic": "Private files",
          "question": {
            "en": "Who can open files in a new bucket?",
            "ur": "Naye bucket ki files kaun khol sakta hai?"
          },
          "options": [
            {
              "en": "Everyone on the internet",
              "ur": "Internet par sab"
            },
            {
              "en": "Only people with permission",
              "ur": "Sirf jinhein ijazat ho"
            },
            {
              "en": "Nobody, ever",
              "ur": "Kabhi koi nahi"
            }
          ],
          "correct": 1,
          "reason": {
            "en": "New buckets are private by default.",
            "ur": "Naye buckets default mein private hote hain."
          }
        }
      ],
      "photoTitle": ""
    }
  },
  {
    "title": "Paying for what you use",
    "summary": "Pricing choices and avoiding surprise bills.",
    "otherConcept": [
      {
        "title": "",
        "code": "",
        "en": "There are three common ways to pay. On-Demand is like a taxi: use it now, pay for that ride.",
        "ur": "Payment ke teen aam tareeqe hain. On-Demand taxi jaisa hai: abhi use karo, usi ride ke paise do."
      },
      {
        "title": "",
        "code": "",
        "en": "Savings Plans are like a yearly pass: you promise to keep using it, so each ride costs less.",
        "ur": "Savings Plans saalana pass jaisa hai: aap use karte rehne ka wada karte ho, is liye har ride sasti parti hai."
      },
      {
        "title": "",
        "code": "",
        "en": "Spot is like a cheap standby seat: a great price, but you may lose it. A budget alert warns you when spending goes up.",
        "ur": "Spot saste standby seat jaisa hai: qeemat achi, lekin seat ja sakti hai. Budget alert kharcha barhne par khabar deta hai."
      }
    ],
    "cricket": {
      "en": "On-Demand is a match-day ticket. Savings Plans are a season pass. Spot is a cheap last-minute seat you may have to give up.",
      "ur": "On-Demand match day ka ticket hai. Savings Plans season pass hai. Spot aakhri waqt ka sasta seat hai jo chorna par sakta hai."
    },
    "lesson": {
      "minutes": 6,
      "goal": {
        "en": "Compare the main ways to pay and avoid a surprise bill.",
        "ur": "Payment ke bare tareeqe compare karo aur achanak bill se bacho."
      },
      "concept": [
        {
          "title": "",
          "code": "",
          "en": "With On-Demand, you pay for the time your server runs. There is no long promise. It is simple, but often costs the most.",
          "ur": "On-Demand mein aap utna dete ho jitni dair server chale. Koi lamba wada nahi. Aasaan hai, lekin aksar sab se mehnga hota hai."
        },
        {
          "title": "",
          "code": "",
          "en": "With Savings Plans, you promise to use a certain amount for one or three years and get a lower price.",
          "ur": "Savings Plans mein aap ek ya teen saal tak ek khaas had tak use karne ka wada karte ho, aur qeemat kam hoti hai."
        },
        {
          "title": "",
          "code": "",
          "en": "Spot uses spare AWS computers at a big discount, but AWS can take them back. Set a budget alert so you know early if costs rise.",
          "ur": "Spot AWS ke khali computers bari discount par deta hai, lekin AWS unhein wapas le sakta hai. Budget alert lagao taake kharcha barhe to jaldi pata chale."
        }
      ],
      "think": {
        "en": "Your job can stop and continue later. Which option could save the most?",
        "ur": "Aap ka kaam ruk kar baad mein chal sakta hai. Kaunsa option sab se zyada bachat dega?"
      },
      "example": {
        "en": "On-Demand is daily rent. Savings Plans are a yearly contract with a discount. Spot is a cheap empty stall you may have to leave.",
        "ur": "On-Demand rozana kiraya hai. Savings Plans discount wala saalana contract hai. Spot sasta khali stall hai jo chorna par sakta hai."
      },
      "exampleUsesInterest": false,
      "diagram": {
        "type": "bars",
        "caption": {
          "en": "Lowest possible cost compared with On-Demand. AWS says savings can reach 72% and 90%. Yours may be smaller.",
          "ur": "On-Demand ke muqable mein kam se kam kharcha. AWS ke mutabiq bachat 72% aur 90% tak ho sakti hai. Aap ki bachat kam bhi ho sakti hai."
        },
        "nodes": [],
        "edges": [],
        "bars": [
          {
            "label": "On-Demand",
            "value": 100,
            "note": {
              "en": "Full price",
              "ur": "Poori qeemat"
            },
            "unit": "%"
          },
          {
            "label": "Savings Plans",
            "value": 28,
            "note": {
              "en": "Save up to 72%",
              "ur": "72% tak bachat"
            },
            "unit": "%"
          },
          {
            "label": "Spot",
            "value": 10,
            "note": {
              "en": "Save up to 90%",
              "ur": "90% tak bachat"
            },
            "unit": "%"
          }
        ]
      },
      "trick": {
        "en": "Now = On-Demand. Promise = Savings Plans. Spare = Spot.",
        "ur": "Abhi = On-Demand. Wada = Savings Plans. Khali = Spot."
      },
      "notes": [
        {
          "en": "On-Demand is flexible, with no long promise.",
          "ur": "On-Demand flexible hai, lamba wada nahi."
        },
        {
          "en": "Savings Plans lower the price if you commit.",
          "ur": "Savings Plans wada karne par qeemat kam karte hain."
        },
        {
          "en": "Spot is cheap but can be taken back.",
          "ur": "Spot sasta hai lekin wapas liya ja sakta hai."
        }
      ],
      "deeper": {
        "en": "A budget alert only tells you about spending. It does not stop your servers by itself, so clean up what you no longer use.",
        "ur": "Budget alert sirf kharche ki khabar deta hai. Yeh khud servers band nahi karta, is liye jo use nahi ho raha usay saaf karo."
      },
      "ideas": [
        {
          "term": "On-Demand",
          "meaning": {
            "en": "Pay for the time you use, with no long promise.",
            "ur": "Jitna use karo utna do, lamba wada nahi."
          }
        },
        {
          "term": "Savings Plans",
          "meaning": {
            "en": "Promise steady use for a lower price.",
            "ur": "Musalsal use ka wada karo aur kam qeemat lo."
          }
        },
        {
          "term": "Spot",
          "meaning": {
            "en": "Use spare computers cheaply, but AWS can take them back.",
            "ur": "Khali computers saste milte hain, lekin AWS wapas le sakta hai."
          }
        }
      ],
      "interview": [
        {
          "question": {
            "en": "When would you use Spot?",
            "ur": "Spot kab use karoge?"
          },
          "answer": {
            "en": "For work that can stop and continue later, such as processing many files.",
            "ur": "Aise kaam ke liye jo ruk kar baad mein chal sake, jaise bohat si files process karna."
          }
        },
        {
          "question": {
            "en": "How do you avoid a surprise bill?",
            "ur": "Achanak bill se kaise bachoge?"
          },
          "answer": {
            "en": "Set budget alerts, check costs often, and delete what you no longer use.",
            "ur": "Budget alerts lagao, kharcha check karte raho, aur jo use nahi ho raha usay delete karo."
          }
        }
      ],
      "quiz": [
        {
          "topic": "On-Demand",
          "question": {
            "en": "You need a server for two hours today. What fits best?",
            "ur": "Aaj do ghante ke liye server chahiye. Kya behtar hai?"
          },
          "options": [
            {
              "en": "A three-year promise",
              "ur": "Teen saal ka wada"
            },
            {
              "en": "On-Demand",
              "ur": "On-Demand"
            },
            {
              "en": "Buying a server",
              "ur": "Server khareedna"
            }
          ],
          "correct": 1,
          "reason": {
            "en": "On-Demand has no long promise, so it fits short work.",
            "ur": "On-Demand mein lamba wada nahi, is liye chote kaam ke liye theek hai."
          }
        },
        {
          "topic": "Spot",
          "question": {
            "en": "What is the risk with Spot?",
            "ur": "Spot ka risk kya hai?"
          },
          "options": [
            {
              "en": "AWS can take the computer back",
              "ur": "AWS computer wapas le sakta hai"
            },
            {
              "en": "It always costs the most",
              "ur": "Yeh hamesha sab se mehnga hota hai"
            },
            {
              "en": "It needs a three-year promise",
              "ur": "Is mein teen saal ka wada hota hai"
            }
          ],
          "correct": 0,
          "reason": {
            "en": "Spot uses spare computers. AWS may need them again.",
            "ur": "Spot khali computers hain. AWS ko dobara zaroorat par sakti hai."
          }
        },
        {
          "topic": "Budget alerts",
          "question": {
            "en": "What does a budget alert do?",
            "ur": "Budget alert kya karta hai?"
          },
          "options": [
            {
              "en": "Pays your bill",
              "ur": "Bill ada karta hai"
            },
            {
              "en": "Deletes your servers",
              "ur": "Servers delete karta hai"
            },
            {
              "en": "Warns you about spending",
              "ur": "Kharche ki khabar deta hai"
            }
          ],
          "correct": 2,
          "reason": {
            "en": "It warns you, so you can act early.",
            "ur": "Yeh khabar deta hai taake aap waqt par qadam uthao."
          }
        }
      ],
      "photoTitle": ""
    }
  }
];
