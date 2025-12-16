#![no_std]

use soroban_sdk::{contract, contractimpl, Address, Env};

#[contract]
pub struct SubscriptionContract;

#[contractimpl]
impl SubscriptionContract {
    pub fn subscribe(env: Env, user: Address, days: u64) {
        let now = env.ledger().timestamp();
        let expiry = now + days * 24 * 60 * 60;
        env.storage().instance().set(&user, &expiry);
    }

    pub fn is_active(env: Env, user: Address) -> bool {
        let now = env.ledger().timestamp();
        match env.storage().instance().get::<Address, u64>(&user) {
            Some(expiry) => expiry > now,
            None => false,
        }
    }

    pub fn get_expiry(env: Env, user: Address) -> u64 {
        env.storage().instance().get(&user).unwrap_or(0)
    }
}
