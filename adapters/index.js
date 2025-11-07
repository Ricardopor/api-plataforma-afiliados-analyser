const drCashAdapter = require('./drCashAdapter');

class AdapterRegistry {
    constructor() {
        this.adapters = [
            drCashAdapter
        ];
    }

    findAdapter(data) {
        for (const adapter of this.adapters) {
            if (adapter.canHandle(data)) {
                return adapter;
            }
        }
        return null;
    }

    processConversion(data) {
        const adapter = this.findAdapter(data);
        
        if (!adapter) {
            console.log('❌ Nenhum adapter encontrado para processar os dados');
            return null;
        }

        return adapter.process(data);
    }

    listAdapters() {
        return this.adapters.map(a => a.platform);
    }
}

module.exports = new AdapterRegistry();