//CONFIGURATION
async function getOpenAIApiKey() {
  const response = await fetch('config.json');
  const config = await response.json();
  return config.OPENAI_API_KEY;
}

//BASE DE CONNAISSANCES LOCALE
const knowledgeBase = [
  {question: "Quels sont vos horaires ?", answer: "Nous sommes ouverts du lundi au vendredi de 8h à 18h, et le samedi de 9h à 12h. Pour les urgences, nous sommes disponibles 24h/24 et 7j/7."},
  {question: "Quels sont vos tarifs ?", answer: "Déplacement standard : 60€. Tarif horaire : 45€/h. Devis gratuit avant intervention."},
  {question: "Intervenez-vous en urgence ?", answer: "Oui, 24h/24 et 7j/7 au 02 62 68 89 69."},
  {question: "Quelle est votre zone d'intervention ?", answer: "Région d'Anjou et environs (rayon de 30 km)."},
  {question: "Comment réparer une fuite d'eau ?", answer: "1) Coupez l'eau. 2) Essuyez. 3) Appelez-nous. Ne prenez pas de risques."},
  {question: "Mon robinet goutte, que faire ?", answer: "C'est souvent un joint usé. Nous pouvons le remplacer rapidement."}
];

//FONCTION POUR ENVOYER UNE QUESTION À OPENAI
async function envoyerQuestionOpenAI(question) {
  addMessage("Un instant, je réfléchis...", false);
  
  try {
    const apiKey = await getOpenAIApiKey();
    
    const response = await fetch("https://api.openai.com/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": "Bearer " + apiKey
      },
      body: JSON.stringify({
        model: "gpt-3.5-turbo", // Modèle correct
        messages: [
          { role: "system", content: "Tu es Plombot, un expert plombier utile et professionnel. Tu réponds de façon courte." },
          { role: "user", content: question }
        ],
        temperature: 0.7
      })
    });

    const data = await response.json();
    
    // Suppression du message d'attente
    const chatArea = document.getElementById('chat-area');
    if(chatArea.lastChild.textContent === "Un instant, je réfléchis...") {
        chatArea.lastChild.remove();
    }

    if (data.error) {
      console.error("Erreur API:", data.error);
      addMessage("Erreur : " + data.error.message, false);
    } else if (data.choices && data.choices[0]) {
      addMessage(data.choices[0].message.content, false);
    }

  } catch (err) {
    const chatArea = document.getElementById('chat-area');
    if(chatArea.lastChild.textContent === "Un instant, je réfléchis...") {
        chatArea.lastChild.remove();
    }
    console.error(err);
    addMessage("Erreur de connexion (Vérifiez que vous utilisez Live Server).", false);
  }
}

//AJOUTER UN MESSAGE (INTERFACE)
function addMessage(text, isUser) {
  const el = document.createElement('div');
  el.className = 'message ' + (isUser ? 'user' : 'bot');
  
  // Petite amélioration : conversion des sauts de ligne en HTML
  el.innerHTML = text.replace(/\n/g, "<br>");
  
  const chatArea = document.getElementById('chat-area');
  chatArea.appendChild(el);
  chatArea.scrollTop = chatArea.scrollHeight;
}

//GESTION DES SUGGESTIONS
function createSuggestions() {
  const suggestionsDiv = document.getElementById('suggestions');
  suggestionsDiv.innerHTML = "";
  knowledgeBase.forEach(item => {
    const btn = document.createElement('button');
    btn.className = "suggestion-btn";
    btn.textContent = item.question;
    btn.onclick = () => {
      // On simule l'envoi par l'utilisateur
      document.getElementById('user-input').value = item.question;
      document.getElementById('user-form').dispatchEvent(new Event('submit'));
    };
    suggestionsDiv.appendChild(btn);
  });
}

//ECOUTEUR DU FORMULAIRE
document.getElementById('user-form').addEventListener('submit', function(e) {
  e.preventDefault();
  const input = document.getElementById('user-input');
  const question = input.value.trim();
  if (!question) return;

  // 1. Afficher la question utilisateur
  addMessage(question, true);
  input.value = "";

  // 2. Vérifier la base de connaissances locale
  const match = knowledgeBase.find(q => q.question.toLowerCase() === question.toLowerCase());

  if (match) {
    // Réponse locale immédiate
    setTimeout(() => addMessage(match.answer, false), 500);
  } else {
    // Appel API OpenAI
    envoyerQuestionOpenAI(question);
  }
});

// INITIALISATION
createSuggestions();