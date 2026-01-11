import Event from "../models/Event.js";

const cleanupExpiredEvents = async () => {
    try {
        const today = new Date();
        today.setHours(0, 0, 0, 0);

        const result = await Event.updateMany(
            {
                date: { $lt: today },
                isExpired: false
            },
            { $set: { isExpired: true } }
        );

        console.log(`🧹 Marked ${result.modifiedCount} events as expired`);
    } catch (error) {
        console.error("❌ Expired cleanup failed:", error.message);
    }
};

export default cleanupExpiredEvents;
