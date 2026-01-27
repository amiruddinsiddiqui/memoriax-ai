import { queryService } from "../services/query.service.js";


export const handleQuery = async (req, res) => {
    try {
        const { query } = req.body;
        if (!query) return res.status(404).json({error:"Query required"});

        const result = await queryService(query, req.user.id);

        return res.status(200).json({response:result});
    } catch (e) {
        console.log(e)
        return res.status(500).json({error:"Internal server error"});
    }
}
