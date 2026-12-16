const box = document.getElementById("messages");
const input = document.getElementById("input");

function add(text, who) {
  const div = document.createElement("div");
  div.className = who;
  div.innerHTML = text;
  box.appendChild(div);
  box.scrollTop = box.scrollHeight;
}

function reply(q) {
  q = q.toLowerCase();

  if (q.includes("discount") || q.includes("promotion") || q.includes("voucher"))
    return "Shopee vouchers and promotions change often, so tap the Shopee link and check the voucher section at checkout — you might catch a sweet deal.";
  if (q.includes("sweet") || q.includes("candy"))
    return 'Belle sounds like you — sweet like candy. <a href="https://s.shopee.com.my/5VXetALjet" target="_blank">See Bella Park on Shopee</a>';

  if (q.includes("classy") || q.includes("vanilla") || q.includes("perfume") || q.includes("scent"))
    return 'Bella Park has 8 scents, one for every mood. Duchess feels classy and expensive. <a href="https://s.shopee.com.my/5VXetALjet" target="_blank">See Bella Park on Shopee</a>';

  if (q.includes("shirt") || q.includes("tee") || q.includes("size") || q.includes("colour") || q.includes("color"))
    return 'The plain tee is 200+ GSM, 100% cotton, adults S-XXL and kids 2-14 years. <a href="https://s.shopee.com.my/907X3YSSWm" target="_blank">See the T-shirt on Shopee</a>';

  if (q.includes("mosquito") || q.includes("baby") || q.includes("kid") || q.includes("spray"))
    return 'Green World spray is natural lemongrass, DEET-free, up to 5 hours. Kids 2+ can spray on skin and clothes; for babies, spray on clothes only. <a href="https://s.shopee.com.my/1BOidFvNN0" target="_blank">See the spray on Shopee</a>';

  if (q.includes("delivery") || q.includes("shipping"))
 return "Delivery fee and time are shown on the Shopee listing at checkout, because they depend on your area and vouchers.";
  
  if (q.includes("price") || q.includes("how much"))
    return "Prices and vouchers can change, so please check the latest price on the Shopee listing.";

  if (q.includes("order") || q.includes("buy"))
    return "Tap the Shopee link for the product you like, choose your scent, colour or size, then check out on Shopee as usual.";

  return "I can help with Bella Park perfume, the plain cotton T-shirt, or Green World mosquito spray. Which one are you curious about?";
}

function send() {
  const text = input.value.trim();
  if (!text) return;
  add(text, "user");
  input.value = "";
  setTimeout(() => add(reply(text), "bot"), 400);
}

document.getElementById("send").onclick = send;
input.addEventListener("keydown", e => {
  if (e.key === "Enter") send();
});
