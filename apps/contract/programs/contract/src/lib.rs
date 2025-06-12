use anchor_lang::prelude::*;

declare_id!("HRiqnJwNngpzYeEjzDZN3vS9rnRZk1HzVrHrzy9vJAX7");

#[program]
pub mod contract {
    use super::*;

    pub fn initialize(ctx: Context<Initialize>) -> Result<()> {
        msg!("Greetings from: {:?}", ctx.program_id);
        Ok(())
    }
}

#[derive(Accounts)]
pub struct Initialize {}

// register user
// set a target with deadline
// submit proof
// disburse rewards
// token pool
