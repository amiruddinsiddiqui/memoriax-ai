import {Facts} from "@project/shared/model/fact.model";

export const handleUserFact = async (req, res) => {
    try{
        const userId = req.user.id;
        const userFacts = await Facts.find({userId});
        return res.status(200).json({response:userFacts});
    } catch (e) {
        return res.status(500).json({ error: "Server error" });
    }
}