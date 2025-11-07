class DrCashAdapter {
    constructor() {
        this.platform = 'drcash';
    }

    canHandle(query) {
        return query.uuid && query.status && query.payment;
    }

    normalize(query) {
        const statusMap = {
            'aprovada': 'approved',
            'suspensa': 'pending',
            'rejeitada': 'rejected'
        };

        return {
            conversionId: query.uuid,
            platform: this.platform,
            customerEmail: 'N/A',
            customerName: 'N/A',
            rawData: query
        };
    }

    process(query) {
        if (!this.canHandle(query)) {
            return null;
        }

        try {
            const normalized = this.normalize(query);
            console.log(`✅ Dr. Cash: Conversão processada - ${normalized.conversionId}`);
            return normalized;
        } catch (error) {
            console.error(`❌ Dr. Cash: Erro ao processar - ${error.message}`);
            return null;
        }
    }
}

module.exports = new DrCashAdapter();