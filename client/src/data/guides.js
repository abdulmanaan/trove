import moving from "../assets/use-cases/moving.png";
import policy from "../assets/use-cases/policy.png";
import loss from "../assets/use-cases/loss.png";

export const guides = [
  {
    slug: "how-to-make-a-home-inventory",
    title: "How to make a home inventory in one weekend",
    summary:
      "A simple room by room plan to record what you own without losing a whole month.",
    readTime: "5 min read",
    image: moving,
    imageAlt: "Living room with stacked moving boxes",
    sections: [
      {
        heading: "Start with the expensive rooms",
        text: "Begin where the money is: the living room, the primary bedroom and the office. Electronics, jewelry, art and furniture make up most of a home's value, so covering them first gives you the most protection for the least time.",
      },
      {
        heading: "Photo, price, receipt",
        text: "For each item, take one clear photo, write down what you paid and when, and snap the receipt if you still have it. If the receipt is gone, a bank statement or an order email works too. A good guess is better than nothing, and you can fix it later.",
      },
      {
        heading: "Finish the rest in short sessions",
        text: "Kitchens, closets and garages hold lots of small things. Do one room per sitting and photograph shelves and drawers as a group. Then set a yearly reminder to add anything new.",
      },
    ],
  },
  {
    slug: "how-to-tell-if-you-are-underinsured",
    title: "How to tell if you are underinsured",
    summary:
      "Compare what you own with what your policy pays, and spot the gap before it costs you.",
    readTime: "4 min read",
    image: policy,
    imageAlt: "Desk with insurance papers and a cup of coffee",
    sections: [
      {
        heading: "Find your personal property limit",
        text: "Your policy has a limit for your belongings, often called personal property or contents coverage. It is the most the insurer will pay for your things. You can usually find it on the declarations page.",
      },
      {
        heading: "Add up what you own",
        text: "Total the value of everything in your inventory. If that total is higher than your limit, you are underinsured, and after a big loss you would pay the difference yourself.",
      },
      {
        heading: "Check the special limits",
        text: "Many policies pay only a small amount for items like jewelry, watches or art unless you add extra coverage. If you own expensive pieces, ask your insurer about covering them separately.",
      },
    ],
  },
  {
    slug: "what-to-do-after-a-home-loss",
    title: "What to do in the first 48 hours after a loss",
    summary:
      "Clear steps to protect your home, your claim and your money after a fire, flood or break-in.",
    readTime: "6 min read",
    image: loss,
    imageAlt: "Living room drying out after water damage",
    sections: [
      {
        heading: "Stay safe and stop more damage",
        text: "Make sure everyone is safe first. Then, if it is safe, take simple steps so things do not get worse, like covering a broken window or turning off the water.",
      },
      {
        heading: "Document everything before you clean",
        text: "Take photos and videos of the damage before you throw anything away. Insurers often want to see damaged items, so keep them until your adjuster says otherwise.",
      },
      {
        heading: "Call your insurer and keep every receipt",
        text: "Report the loss as soon as you can and write down your claim number. If you need a hotel or meals while your home is repaired, keep those receipts too, as many policies cover extra living costs.",
      },
    ],
  },
];
