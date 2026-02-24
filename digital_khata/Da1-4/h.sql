USE kaka_grocery_db;

INSERT INTO customers (id,customer_name,phone,city) 
VALUES (10,'Zoya','9000011111','Mumbai'),
        (20,'Babu Rao','922223333','Delhi'),
		(30,'Chirag','94444555555','Mumbai'),
        (50,'Shah','9444455555','Delhi'),
        (100,'....','.....','...'),
		(101,'Zoya Khan','8888899996666','Mumbai'),
        (102,'Babu Rao','9222273333','Delhi'),
        (103,'Chirag Shah','922223666333','Delhi')
;
SELECT * FROM customers;
