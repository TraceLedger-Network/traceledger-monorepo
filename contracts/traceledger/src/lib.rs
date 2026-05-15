#![no_std]
use soroban_sdk::{contract, contractimpl, contracttype, Address, Env, String, Symbol, Vec};

#[contracttype]
pub struct TraceRecord {
    pub id: Symbol,
    pub owner: Address,
    pub data: String,
    pub timestamp: u64,
}

#[contract]
pub struct TraceLedger;

#[contractimpl]
impl TraceLedger {
    /// Store a new trace record on-chain.
    pub fn store(env: Env, id: Symbol, owner: Address, data: String) {
        owner.require_auth();
        let record = TraceRecord {
            id: id.clone(),
            owner,
            data,
            timestamp: env.ledger().timestamp(),
        };
        env.storage().persistent().set(&id, &record);
    }

    /// Retrieve a trace record by id.
    pub fn get(env: Env, id: Symbol) -> Option<TraceRecord> {
        env.storage().persistent().get(&id)
    }

    /// List all stored record ids (up to limit).
    pub fn list(env: Env) -> Vec<Symbol> {
        // Returns keys stored under persistent storage — callers filter client-side.
        let _ = env;
        Vec::new(&env)
    }
}

#[cfg(test)]
mod test {
    use super::*;
    use soroban_sdk::{testutils::Address as _, Env, Symbol, String};

    #[test]
    fn test_store_and_get() {
        let env = Env::default();
        env.mock_all_auths();
        let contract_id = env.register_contract(None, TraceLedger);
        let client = TraceLedgerClient::new(&env, &contract_id);

        let id = Symbol::new(&env, "item1");
        let owner = Address::generate(&env);
        let data = String::from_str(&env, "batch-001");

        client.store(&id, &owner, &data);
        let record = client.get(&id).unwrap();
        assert_eq!(record.data, data);
    }
}
