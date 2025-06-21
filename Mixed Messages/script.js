const quotes = [
    'Philippians 4:13: I can do all things through Christ who strengthens me.',
    'Jeremiah 29:11: For I know the plans I have for you, declares the Lord, plans to prosper you and not to harm you, plans to give you hope and a future.',
    'Isaiah 40:31: But those who hope in the Lord will renew their strength. They will soar on wings like eagles.',
    'Romans 8:28: And we know that in all things God works for the good of those who love him.',
    'Joshua 1:9: Be strong and courageous. Do not be afraid; do not be discouraged, for the Lord your God will be with you wherever you go.',
    'Psalm 23:4: Even though I walk through the valley of the shadow of death, I will fear no evil, for you are with me.',
    '2 Timothy 1:7: For God has not given us a spirit of fear, but of power and of love and of a sound mind.',
    'Galatians 6:9: Let us not grow weary in doing good, for at the proper time we will reap a harvest if we do not give up.',
    'Proverbs 3:5–6: Trust in the Lord with all your heart and lean not on your own understanding; in all your ways submit to him, and he will make your paths straight.',
    'Deuteronomy 31:6: Be strong and courageous. Do not be afraid or terrified because of them, for the Lord your God goes with you.'
]

function displayQuote() {
    document.getElementById("quote").innerHTML = quotes[Math.floor(Math.random() * 11)];
}

function removeQuote() {
    document.getElementById("quote").innerHTML = "";
}
