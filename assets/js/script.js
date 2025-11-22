// const contacts = [
//     {
//         id: 1,
//         name: "Mahdi",
//         image: "./assets/image/instagram-dp-for-boys.jpg",
//         messages: [
//             {
//                 id: 1,
//                 body: "Hello you are fine, My Name is Mahdi .what are you doing?",
//                 date: new Date("2021-03-25"),
//             },

//         ],
//     },
//     {
//         id: 2,
//         name: "Zahra",
//         image: "./assets/image/best-profile-pic-for-instagram-for-girl.jpg",
//         messages: [
//             {
//                 id: 2,
//                 body: "Hello you are fine, My Name is Zahra .what are you doing?",
//                 date: new Date("2022-05-08"),
//             },
//         ],
//     },
//     {
//         id: 3,
//         name: "Niloufar",
//         image: "./assets/image/sad-alone-girl-dp.jpeg",
//         messages: [
//             {
//                 id: 3,
//                 body: "Hello you are fine, My Name is Niloufar .what are you doing?",
//                 date: new Date("2020-07-23"),
//             },
//         ],
//     },
//     {
//         id: 4,
//         name: "Mohammad",
//         image: "./assets/image/single-boy-wallpaper.jpg",
//         messages: [
//             {
//                 id: 4,
//                 body: "Hello you are fine, My Name is Mohammad .what are you doing?",
//                 date: new Date("2023-04-19"),
//             },
//         ],
//     },
//     {
//         id: 5,
//         name: "Ali",
//         image: "./assets/image/single-boy-dp-attitude-Download-576x1024-1.jpg",
//         messages: [
//             {
//                 id: 5,
//                 body: "Hello you are fine, My Name is Ali .what are you doing?",
//                 date: new Date("2024-07-20"),
//             },
//         ],
//     },
//     {
//         id: 6,
//         name: "Fatemeh",
//         image: "./assets/image/hidden-face-girl-dp-39.jpg",
//         messages: [
//             {
//                 id: 6,
//                 body: "Hello you are fine, My Name is Fatemeh .what are you doing?",
//                 date: new Date("2019-05-09"),
//             },
//         ],
//     },
//     {
//         id: 7,
//         name: "Baran",
//         image: "./assets/image/alone-girl.dp_.jpeg",
//         messages: [
//             {
//                 id: 7,
//                 body: "Hello you are fine, My Name is Baran .what are you doing?",
//                 date: new Date("2018-08-16"),
//             },
//         ],
//     },
//     {
//         id: 8,
//         name: "Sahel",
//         image: "./assets/image/sad-alone-girl-dp-alone-girl-dp.jpg",
//         messages: [
//             {
//                 id: 8,
//                 body: "Hello you are fine, My Name is Sahel .what are you doing?",
//                 date: new Date("2024-11-04"),
//             },
//         ],
//     },
//     {
//         id: 9,
//         name: "Amin",
//         image: "./assets/image/profile-pic-for-instagram-for-boy-576x1024-1.jpg",
//         messages: [
//             {
//                 id: 9,
//                 body: "Hello you are fine, My Name is Amin .what are you doing?",
//                 date: new Date("2023-08-20"),
//             },
//         ],
//     },
//     {
//         id: 10,
//         name: "Hamid",
//         image: "./assets/image/latest-dp-images.jpg",
//         messages: [
//             {
//                 id: 10,
//                 body: "Hello you are fine, My Name is Hamid .what are you doing?",
//                 date: new Date("2024-09-30"),
//             },
//         ],
//     },
// ];

// let $ = document;
// const ulListContact = $.querySelector(".list_contact");
// const chatPage = $.querySelector(".chat-page");
// const contactChats = $.querySelector(".contact_chats");
// const chatsMe = $.querySelector(".chats_me");
// const contactName = $.querySelector(".contact_name span");
// const contactImage = $.querySelector(".contact_name img")
// const sendButton = $.querySelector(".send_button");
// const searchInputElem = $.querySelector(".search_input");
// const searchContactsInput = $.querySelector(".search_contacts");

// function contactGenerator(contacts) {
//     let contactElem, newDivElem, contactNameElem, chatContactElem, contactProfileElem;
//     ulListContact.innerHTML = "";
//     for (let contact of contacts) {
//         contactElem = $.createElement("li");
//         newDivElem = $.createElement("div");
//         contactNameElem = $.createElement("span");
//         chatContactElem = $.createElement("p");
//         contactProfileElem = $.createElement("img");

//         contactElem.className = "d-flex align-items-center justify-content-end flex-row mb-2 contact";
//         newDivElem.className = "d-flex flex-column align-items-end";
//         contactNameElem.classList.add("contact_name");
//         chatContactElem.className = "chat_contact m-0";
//         contactProfileElem.className = "rounded-pill me-3 contact_image";

//         contactNameElem.innerHTML = contact.name;
//         for (let chatContact of contact.messages) {
//             chatContactElem.innerHTML = chatContact.body;
//         };
//         contactProfileElem.setAttribute("src", contact.image);

//         newDivElem.append(contactNameElem, chatContactElem);
//         contactElem.append(newDivElem, contactProfileElem);
//         ulListContact.append(contactElem);
//         contactElem.addEventListener("click", () => {
//             contactName.textContent = contact.name;
//             contactImage.setAttribute("src", contact.image);
//             addToChatPage(contact.id);
//         });
//     };
// };
// contactGenerator(contacts);

// function addToChatPage(contactId) {
//     contacts.forEach(function (contact) {
//         contact.messages.forEach(function (message) {
//             if (message.id === contactId) {
//                 contactChats.innerHTML = "";
//                 let chatElem, ChatHistoryElem;
//                 chatElem = $.createElement("p");
//                 ChatHistoryElem = $.createElement("time");
//                 chatElem.innerHTML = message.body;
//                 ChatHistoryElem.innerHTML = `${message.date.getFullYear()} / ${message.date.getMonth()} / ${message.date.getDate()}&nbsp &nbsp${message.date.getHours()} : ${message.date.getMinutes()}`;
//                 chatElem.append(ChatHistoryElem);
//                 contactChats.append(chatElem);
//             };
//         });
//     });
// };

// let chatMeArray = [];
// sendButton.addEventListener("click", function () {
//     let searchInputValue = searchInputElem.value;
//     let newMessageObj = {
//         id: chatMeArray.length + 1,
//         body: searchInputValue,
//         date: new Date(),
//     };
//     chatMeArray.push(newMessageObj);
//     chatsMe.innerHTML = "";
//     chatMeArray.forEach(function (chatMe) {
//         console.log(chatMe.id);

//         let chatMeElem, chatMeHistoryElem;
//         chatMeElem = $.createElement("p");
//         chatMeHistoryElem = $.createElement("time");
//         chatMeElem.innerHTML = chatMe.body;
//         chatMeHistoryElem.innerHTML = `${chatMe.date.getFullYear()} / ${chatMe.date.getMonth()} / ${chatMe.date.getDate()}&nbsp &nbsp${chatMe.date.getHours()} : ${chatMe.date.getMinutes()}`;
//         chatMeElem.append(chatMeHistoryElem);
//         chatsMe.append(chatMeElem);
//         searchInputElem.value = "";
//     });
// });

// window.onload = () => {
//     searchInputElem.focus();
// };

// searchContactsInput.addEventListener("keyup", function () {
//     let searchContactsInputValue = searchContactsInput.value;
//     let filterNameContact = contacts.filter(function (filterName) {
//         return filterName.name.toLocaleLowerCase().startsWith(searchContactsInputValue.toLocaleLowerCase());
//     });
//     console.log(filterNameContact);
//     contactGenerator(filterNameContact);
// });




const contacts = [
    {
        id: 1,
        name: "Mahdi",
        image: "./assets/image/instagram-dp-for-boys.jpg",
        messages: [
            {
                id: 1,
                body: "Hello you are fine, My Name is Mahdi .what are you doing?",
                date: new Date("2021-03-25"),
            },

        ],
    },
    {
        id: 2,
        name: "Zahra",
        image: "./assets/image/best-profile-pic-for-instagram-for-girl.jpg",
        messages: [
            {
                id: 2,
                body: "Hello you are fine, My Name is Zahra .what are you doing?",
                date: new Date("2022-05-08"),
            },
        ],
    },
    {
        id: 3,
        name: "Niloufar",
        image: "./assets/image/sad-alone-girl-dp.jpeg",
        messages: [
            {
                id: 3,
                body: "Hello you are fine, My Name is Niloufar .what are you doing?",
                date: new Date("2020-07-23"),
            },
        ],
    },
    {
        id: 4,
        name: "Mohammad",
        image: "./assets/image/single-boy-wallpaper.jpg",
        messages: [
            {
                id: 4,
                body: "Hello you are fine, My Name is Mohammad .what are you doing?",
                date: new Date("2023-04-19"),
            },
        ],
    },
    {
        id: 5,
        name: "Ali",
        image: "./assets/image/single-boy-dp-attitude-Download-576x1024-1.jpg",
        messages: [
            {
                id: 5,
                body: "Hello you are fine, My Name is Ali .what are you doing?",
                date: new Date("2024-07-20"),
            },
        ],
    },
    {
        id: 6,
        name: "Fatemeh",
        image: "./assets/image/hidden-face-girl-dp-39.jpg",
        messages: [
            {
                id: 6,
                body: "Hello you are fine, My Name is Fatemeh .what are you doing?",
                date: new Date("2019-05-09"),
            },
        ],
    },
    {
        id: 7,
        name: "Baran",
        image: "./assets/image/alone-girl.dp_.jpeg",
        messages: [
            {
                id: 7,
                body: "Hello you are fine, My Name is Baran .what are you doing?",
                date: new Date("2018-08-16"),
            },
        ],
    },
    {
        id: 8,
        name: "Sahel",
        image: "./assets/image/sad-alone-girl-dp-alone-girl-dp.jpg",
        messages: [
            {
                id: 8,
                body: "Hello you are fine, My Name is Sahel .what are you doing?",
                date: new Date("2024-11-04"),
            },
        ],
    },
    {
        id: 9,
        name: "Amin",
        image: "./assets/image/profile-pic-for-instagram-for-boy-576x1024-1.jpg",
        messages: [
            {
                id: 9,
                body: "Hello you are fine, My Name is Amin .what are you doing?",
                date: new Date("2023-08-20"),
            },
        ],
    },
    {
        id: 10,
        name: "Hamid",
        image: "./assets/image/latest-dp-images.jpg",
        messages: [
            {
                id: 10,
                body: "Hello you are fine, My Name is Hamid .what are you doing?",
                date: new Date("2024-09-30"),
            },
        ],
    },
];


let $ = document;
const ulListContact = $.querySelector(".list_contact");
const contactChats = $.querySelector(".contact_chats");
const contactName = $.querySelector(".contact_name span");
const contactImage = $.querySelector(".contact_name img");
const sendButton = $.querySelector(".send_button");
const searchInputElem = $.querySelector(".search_input");
const searchContactsInput = $.querySelector(".search_contacts");

let activeContactId = null;

function contactGenerator(list) {
    ulListContact.innerHTML = "";

    list.forEach(contact => {
        const li = $.createElement("li");
        li.className = "d-flex align-items-center justify-content-end flex-row mb-2 contact";

        const div = $.createElement("div");
        div.className = "d-flex flex-column align-items-end";

        const nameElem = $.createElement("span");
        nameElem.className = "contact_name";
        nameElem.textContent = contact.name;

        const lastMsgElem = $.createElement("p");
        lastMsgElem.className = "chat_contact m-0";
        lastMsgElem.textContent = contact.messages.at(-1)?.body || "";

        const img = $.createElement("img");
        img.className = "rounded-pill me-3 contact_image";
        img.src = contact.image;

        div.append(nameElem, lastMsgElem);
        li.append(div, img);

        li.addEventListener("click", () => {
            activeContactId = contact.id;
            contactName.textContent = contact.name;
            contactImage.src = contact.image;

            loadChat(contact.id);
        });

        ulListContact.append(li);
    });
}

contactGenerator(contacts);

// function loadChat(contactId) {
//     const contact = contacts.find(c => c.id === contactId);
//     if (!contact) return;

//     contactChats.innerHTML = "";

//     contact.messages.forEach(msg => {
//         const p = $.createElement("p");
//         const time = $.createElement("time");

//         p.textContent = msg.body;
//         const h = String(msg.date.getHours()).padStart(2, "0");
//         const m = String(msg.date.getMinutes()).padStart(2, "0");
//         time.textContent = `${msg.date.getFullYear()}/${msg.date.getMonth() + 1}/${msg.date.getDate()} ${h}:${m}`;

//         p.append(time);
//         contactChats.append(p);
//     });

//     contactChats.scrollTop = contactChats.scrollHeight;
// }

// sendButton.addEventListener("click", () => {
//     if (!activeContactId) return;

//     let value = searchInputElem.value.trim();
//     if (!value) return;

//     const contact = contacts.find(c => c.id === activeContactId);
//     const newMsgId = contact.messages.length ? Math.max(...contact.messages.map(m => m.id)) + 1 : 1;

//     const newMsg = { id: newMsgId, body: value, date: new Date() };
//     contact.messages.push(newMsg);

//     searchInputElem.value = "";
//     loadChat(activeContactId);
// });


sendButton.addEventListener("click", () => {
    if (!activeContactId) return;

    let value = searchInputElem.value.trim();
    if (!value) return;

    const contact = contacts.find(c => c.id === activeContactId);
    const newMsgId = contact.messages.length ? Math.max(...contact.messages.map(m => m.id)) + 1 : 1;

    const newMsg = { id: newMsgId, body: value, date: new Date(), self: true }; // علامت پیام خودی
    contact.messages.push(newMsg);

    searchInputElem.value = "";
    loadChat(activeContactId);
});

function loadChat(contactId) {
    const contact = contacts.find(c => c.id === contactId);
    if (!contact) return;

    contactChats.innerHTML = "";

    contact.messages.forEach(msg => {
        const p = document.createElement("p");
        const time = document.createElement("time");

        p.textContent = msg.body;

        if (msg.self) {
            p.classList.add("self");
        }

        const h = String(msg.date.getHours()).padStart(2, "0");
        const m = String(msg.date.getMinutes()).padStart(2, "0");
        time.textContent = `${msg.date.getFullYear()}/${msg.date.getMonth() + 1}/${msg.date.getDate()} ${h}:${m}`;

        p.append(time);
        contactChats.append(p);
    });

    contactChats.scrollTop = contactChats.scrollHeight;
}

searchContactsInput.addEventListener("keyup", function () {
    const query = searchContactsInput.value.toLowerCase();
    const filteredContacts = contacts.filter(c => c.name.toLowerCase().startsWith(query));

    contactGenerator(filteredContacts);

    if (activeContactId && filteredContacts.some(c => c.id === activeContactId)) {
        loadChat(activeContactId);
    } else {
        contactChats.innerHTML = "";
        activeContactId = null;
    }
});

window.onload = () => searchInputElem.focus();


