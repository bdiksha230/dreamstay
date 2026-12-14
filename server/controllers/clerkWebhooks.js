import connectDB from "../configs/db.js";
import User from "../models/User.js";
import { Webhook } from "svix";
import mongoose from "mongoose";

const clerkWebhooks = async (req, res) => {
    try {
        await connectDB();
        // create svix instance with clerk webhook secret
        const whook = new Webhook(process.env.CLERK_WEBHOOK_SECRET)

        // getting headers
        const headers = {
            "svix-id": req.headers["svix-id"],
            "svix-timestamp": req.headers["svix-timestamp"],
            "svix-signature": req.headers["svix-signature"],
        };

        // verify headers
        await whook.verify(JSON.stringify(req.body), headers)

        const { data, type } = req.body



        // switch cases for differnt event
        switch (type) {
            case "user.created": {
                const userData = {
                    _id: data.id,
                    email: data.email_addresses?.[0]?.email_address || "",
                    username: data.first_name + " " + data.last_name,
                    image: data.image_url,
                }
                await User.create(userData)
                break;
            }

            case "user.updated": {
                const userData = {
                    _id: data.id,
                    email: data.email_addresses?.[0]?.email_address || "",
                    username: data.first_name + " " + data.last_name,
                    image: data.image_url,
                }
                await User.findByIdAndUpdate(data.id, userData)
                break;
            }
            case "user.deleted": {
                await User.findByIdAndDelete(data.id)
                break;
            }
            default:
                break;
        }
        res.json({ success: true, message: "Webhook received" })


    } catch (error) {
        console.log(error.message)
        res.json({ success: false, message: error.message });
    }
}

export default clerkWebhooks;