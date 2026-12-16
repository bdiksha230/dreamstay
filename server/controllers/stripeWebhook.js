import stripe from 'stripe'
import Booking from '../models/Booking.js';

// Api to handle stripe webhook
export const stripeWebhoops = async (req, res) => {
    // stripe gatway initialize
    const stripeInstance = new stripe(process.env.STRIPE_SECRET_KEY);
    const sig = req.headers['stripe-signature'];
    let event;

    try {
        event = stripeInstance.webhooks.constructEvent(req.body, sig, process.env.STRIPE_WEBHOOKS_SECRET);
    } catch (error) {
        res.status(400).send(`Webhook Error : ${error.message}`);
    }

    // Handle the event
    if(event.type === "payment_intent.succeeded"){
        const paymentIntent = event.data.object;
        const paymentIntentId = paymentIntent.id;

        // getting session metadata
        const session = await stripeInstance.checkout.sessions.list({
            payment_intent: paymentIntentId,
        })

        const {bookingId} = session.data[0].metadata;
        // Mark payment as paid
        await Booking.findByIdAndUpdate(bookingId, 
            {isPaid: true, paymentMethod: "Stripe"}
        )

    }else {
        console.log("unhandle event type:", event.type)
    }
    res.json({received: true})
}