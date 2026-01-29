// Builder Pattern: Query Builder
// Constructs complex objects step by step

class Query {
  private selectFields: string[] = [];
  private fromTable: string = '';
  private whereConditions: string[] = [];
  private orderByField: string = '';
  private limitValue: number = 0;

  getQuery(): string {
    let query = `SELECT ${this.selectFields.join(', ')} FROM ${this.fromTable}`;

    if (this.whereConditions.length > 0) {
      query += ` WHERE ${this.whereConditions.join(' AND ')}`;
    }

    if (this.orderByField) {
      query += ` ORDER BY ${this.orderByField}`;
    }

    if (this.limitValue > 0) {
      query += ` LIMIT ${this.limitValue}`;
    }

    return query + ';';
  }

  setSelect(fields: string[]): void {
    this.selectFields = fields;
  }

  setFrom(table: string): void {
    this.fromTable = table;
  }

  setWhere(conditions: string[]): void {
    this.whereConditions = conditions;
  }

  setOrderBy(field: string): void {
    this.orderByField = field;
  }

  setLimit(value: number): void {
    this.limitValue = value;
  }
}

// Builder
class QueryBuilder {
  private query: Query;

  constructor() {
    this.query = new Query();
  }

  select(...fields: string[]): QueryBuilder {
    this.query.setSelect(fields);
    return this;
  }

  from(table: string): QueryBuilder {
    this.query.setFrom(table);
    return this;
  }

  where(...conditions: string[]): QueryBuilder {
    this.query.setWhere(conditions);
    return this;
  }

  orderBy(field: string): QueryBuilder {
    this.query.setOrderBy(field);
    return this;
  }

  limit(value: number): QueryBuilder {
    this.query.setLimit(value);
    return this;
  }

  build(): Query {
    return this.query;
  }
}

// Usage
export function runBuilderExample() {
  console.log('=== Builder Pattern: Query Builder ===\n');

  const query1 = new QueryBuilder()
    .select('id', 'name', 'email')
    .from('users')
    .where('age > 18', 'status = "active"')
    .orderBy('name')
    .limit(10)
    .build();

  console.log('Query 1:');
  console.log(query1.getQuery());

  const query2 = new QueryBuilder()
    .select('*')
    .from('products')
    .where('price < 100')
    .build();

  console.log('\nQuery 2:');
  console.log(query2.getQuery());

  console.log('\n');
}
