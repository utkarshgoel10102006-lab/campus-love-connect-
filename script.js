let profile = {};
let photoVerified = false;
let registeredEmails = []; // store emails to ensure unique profiles

function switchScreen(showId){
  document.querySelectorAll(".screen").forEach(s=>s.classList.remove("active"));
  document.getElementById(showId).classList.add("active");
}

// Login / Signup
function login(){
  const email = document.getElementById("email").value.trim();
  const password = document.getElementById("password").value;

  const loginStatus = document.getElementById("loginStatus");
  loginStatus.style.color = "#fff";

  // Validate DTU email
  if(!email.endsWith("@dtu.ac.in")){
    loginStatus.innerText = "❌ Use your DTU email only";
    return;
  }

  // Ensure unique email
  if(registeredEmails.includes(email)){
    loginStatus.innerText = "❌ Email already used";
    return;
  }

  if(password.length < 6){
    loginStatus.innerText = "❌ Password must be at least 6 characters";
    return;
  }

  // Save email to simulate unique profile
  registeredEmails.push(email);
  profile.email = email;
  profile.password = password;

  loginStatus.innerText = "✅ Email valid!";
  switchScreen("profileScreen");
}

// Photo Verification Simulation (safe)
function verifyPhoto(){
  const fileInput = document.getElementById("profilePhoto");
  const status = document.getElementById("photoStatus");

  if(!fileInput.files[0]){
    alert("Please upload a profile photo first!");
    return;
  }

  status.innerText = "Verifying photo... (safe & private)";
  
  setTimeout(()=>{
    const selectedGender = document.getElementById("gender").value;
    const detectedGender = mockAIGenderDetection();

    if(selectedGender===detectedGender || selectedGender==="other"){
      status.innerText = `✅ Verified as ${detectedGender}`;
      photoVerified = true;
      document.getElementById("saveProfileBtn").disabled = false;
    }else{
      status.innerText = `❌ Gender mismatch! AI thinks ${detectedGender}`;
      photoVerified = false;
      document.getElementById("saveProfileBtn").disabled = true;
    }
  },1500);
}

// Mock AI gender detection (safe, image not saved outside browser)
function mockAIGenderDetection(){
  const genders=["boy","girl"];
  return genders[Math.floor(Math.random()*genders.length)];
}

// Save Profile
function saveProfile(){
  if(!photoVerified){
    alert("Photo must be verified first! 💖");
    return;
  }
  profile.nickname = document.getElementById("nickname").value;
  profile.branch = document.getElementById("branch").value;
  profile.gender = document.getElementById("gender").value;
  profile.lookingFor = document.getElementById("lookingFor").value;
  profile.bio = document.getElementById("bio").value;

  if(!profile.nickname || !profile.branch || !profile.gender || !profile.lookingFor){
    alert("Please fill all fields ❤️");
    return;
  }

  switchScreen("feedScreen");
}

// Feed
function addPost(){
  const text = document.getElementById("postInput").value;
  if(text.trim()==="") return;
  const postBox = document.getElementById("posts");
  const post = document.createElement("div");
  post.className="post";
  post.innerText="💌 "+text;
  post.onclick = ()=>switchScreen("chatScreen");
  postBox.prepend(post);
  document.getElementById("postInput").value="";
}

// Chat
function backToFeed(){ switchScreen("feedScreen"); }
function sendMessage(){
  const msg=document.getElementById("chatMsg").value;
  if(msg.trim()==="") return;

  const chatBox=document.getElementById("chatBox");
  let sentMsg=document.createElement("div");
  sentMsg.className="message sent";
  sentMsg.innerText=msg;
  chatBox.appendChild(sentMsg);
  document.getElementById("chatMsg").value="";
  chatBox.scrollTop=chatBox.scrollHeight;

  // AI flirty reply
  setTimeout(()=>{
    let reply=document.createElement("div");
    reply.className="message received";
    reply.innerText="😘 Aww you’re so cute!";
    chatBox.appendChild(reply);
    chatBox.scrollTop=chatBox.scrollHeight;
  },1000);
}
