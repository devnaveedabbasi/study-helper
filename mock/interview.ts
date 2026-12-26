import type { InterviewQuestion } from "./types";

/** Interview practice for each sample lesson, by lesson content id. */
export const INTERVIEW: Record<string, InterviewQuestion[]> = {
  cloud: [
    { question: { en: "Why do companies move to the cloud?", ur: "Companies cloud par kyun jati hain?" }, answer: { en: "They pay for what they use, grow quickly, and do not have to buy or look after hardware.", ur: "Jitna use karein utna dete hain, jaldi barh sakte hain, aur hardware khareedna ya sambhalna nahi parta." } },
    { question: { en: "How do you choose a Region?", ur: "Region kaise chunte ho?" }, answer: { en: "Check distance to users, data laws, price, and whether the services you need are available there.", ur: "Users se faasla, data ke qanoon, qeemat, aur zaroori services wahan hain ya nahi, yeh dekho." } },
  ],
  ec2: [
    { question: { en: "What is the difference between stop and terminate?", ur: "Stop aur terminate mein kya farq hai?" }, answer: { en: "A stopped instance can start again. A terminated instance is deleted for good.", ur: "Stopped instance dobara chal sakta hai. Terminated instance hamesha ke liye delete ho jata hai." } },
    { question: { en: "What is an AMI?", ur: "AMI kya hai?" }, answer: { en: "A template with the operating system and software used to launch an instance.", ur: "Operating system aur software wala template jis se instance launch hota hai." } },
  ],
  security: [
    { question: { en: "What does stateful mean for a security group?", ur: "Security group ke liye stateful ka kya matlab hai?" }, answer: { en: "If a request is allowed in, its reply can leave without a separate rule.", ur: "Request andar aane di gayi to us ka jawab alag rule ke baghair bahar ja sakta hai." } },
    { question: { en: "How would you protect SSH access?", ur: "SSH access ko kaise mehfooz karoge?" }, answer: { en: "Allow port 22 only from a trusted IP address, never from everywhere.", ur: "Port 22 sirf bharose wale IP address ke liye kholo, sab ke liye kabhi nahi." } },
  ],
  s3: [
    { question: { en: "What is the difference between S3 and EC2?", ur: "S3 aur EC2 mein kya farq hai?" }, answer: { en: "S3 stores files as objects. EC2 gives you virtual servers to run programs.", ur: "S3 files ko objects ki tarah rakhta hai. EC2 programs chalane ke liye virtual servers deta hai." } },
    { question: { en: "How do you keep a bucket safe?", ur: "Bucket ko mehfooz kaise rakhte ho?" }, answer: { en: "Keep public access blocked and give each user only the permissions they need.", ur: "Public access block rakho aur har user ko sirf zaroori permissions do." } },
  ],
  billing: [
    { question: { en: "When would you use Spot?", ur: "Spot kab use karoge?" }, answer: { en: "For work that can stop and continue later, such as processing many files.", ur: "Aise kaam ke liye jo ruk kar baad mein chal sake, jaise bohat si files process karna." } },
    { question: { en: "How do you avoid a surprise bill?", ur: "Achanak bill se kaise bachoge?" }, answer: { en: "Set budget alerts, check costs often, and delete what you no longer use.", ur: "Budget alerts lagao, kharcha check karte raho, aur jo use nahi ho raha usay delete karo." } },
  ],
};
