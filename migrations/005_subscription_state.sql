alter table listing_orders add column if not exists stripe_subscription_id text;
alter table listing_orders add column if not exists stripe_customer_id text;
alter table listing_orders add column if not exists previous_tier text;
alter table listing_orders add column if not exists previous_verified boolean;
alter table listing_orders add column if not exists previous_featured boolean;
alter table listing_orders add column if not exists previous_sponsor boolean;

create index if not exists listing_orders_subscription_idx
  on listing_orders (stripe_subscription_id);
