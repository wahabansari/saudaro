import { createHash } from 'node:crypto';

/**
 * The gateway's GraphQL contract (schema-first SDL, version-controlled). It currently contains the health
 * and viewer queries, the authentication and company operations, and their input and output types.
 * Types for other domains (Rfq, Quotation …) are added with their services.
 */
export const typeDefs = /* GraphQL */ `
  """
  Liveness of the gateway itself. Contains no tenant data.
  """
  type HealthStatus {
    status: String!
    service: String!
    version: String!
    time: String!
  }

  """
  The authenticated caller, derived ONLY from the verified access token.
  """
  type Viewer {
    userId: ID!
    companyId: ID
    permissions: [String!]!
  }

  type AuthPayload {
    accessToken: String!
    refreshToken: String!
  }

  type Company {
    id: ID!
    legalName: String!
    countryCode: String!
    roleKey: String!
  }

  input RegisterInput {
    email: String!
    password: String!
    locale: String
  }

  input LoginInput {
    email: String!
    password: String!
  }

  input CreateCompanyInput {
    id: ID
    legalName: String!
    countryCode: String!
  }

  type Subcategory {
    slug: String!
    name: String!
  }

  type Category {
    slug: String!
    name: String!
    icon: String!
    productCount: Int!
    subcategories: [Subcategory!]!
  }

  type NavItem {
    title: String!
    description: String!
    href: String!
  }

  type NavColumn {
    title: String!
    "default or grey"
    tone: String!
    items: [NavItem!]!
  }

  type NavMenu {
    key: String!
    label: String!
    "public and/or app: which header shows the menu"
    surfaces: [String!]!
    columns: [NavColumn!]!
  }

  """
  The site header: dropdown menus plus the product categories (with sub-categories and live product counts).
  """
  type Navigation {
    menus: [NavMenu!]!
    categories: [Category!]!
  }

  type IncotermFacet {
    code: String!
    name: String!
    productCount: Int!
  }

  type SupplierTypeFacet {
    value: String!
    productCount: Int!
  }

  """
  Everything the catalog filter sidebar offers, with how many products each option has.
  """
  type CatalogFilters {
    totalProducts: Int!
    categories: [Category!]!
    incoterms: [IncotermFacet!]!
    supplierTypes: [SupplierTypeFacet!]!
  }

  type ProductCard {
    slug: String!
    title: String!
    supplierName: String!
    supplierSlug: String!
    location: String!
    categorySlug: String!
    categoryName: String!
    "rice, spice or salt: the tint of the card media area"
    kind: String
    "Completed verification levels 1-4; null while the exporter is pending review"
    verifiedLevels: Int
    "Starting unit price (smallest-quantity tier)"
    price: Float!
    currency: String!
    unit: String!
    moq: Float!
    moqUnit: String!
    incoterm: String!
    documentsCount: Int!
    sampleAvailable: Boolean!
  }

  type ProductPage {
    items: [ProductCard!]!
    total: Int!
  }

  type PriceTier {
    minQty: Float!
    "null = no upper bound"
    maxQty: Float
    unitPrice: Float!
  }

  type ProductDocument {
    "Set when a file is stored (downloadable by signed-in users)"
    id: String
    name: String!
    kind: String!
    sizeLabel: String!
    "valid, expired or pending"
    status: String!
    note: String
  }

  type Review {
    buyerType: String!
    buyerCountry: String!
    rating: Int!
    body: String!
  }

  type ExporterCard {
    slug: String!
    name: String!
    city: String!
    countryName: String!
    region: String!
    focus: [String!]!
    certifications: [String!]!
    supplierType: String!
    yearsInBusiness: Int!
    memberSince: Int!
    verifiedLevels: Int
    rating: Float!
    reviewCount: Int!
    responseHours: Int!
    completedDeals: Int!
    productCount: Int!
  }

  type RegionCount {
    name: String!
    exporterCount: Int!
  }

  type ExporterPage {
    items: [ExporterCard!]!
    total: Int!
    verifiedTotal: Int!
    regions: [RegionCount!]!
  }

  input ExporterFilterInput {
    search: String
    region: String
    "best, top-rated, fastest or newest"
    sort: String
    limit: Int
    offset: Int
  }

  type ExporterSummary {
    slug: String!
    name: String!
    city: String!
    countryName: String!
    supplierType: String!
    yearsInBusiness: Int!
    memberSince: Int!
    verifiedLevels: Int
    rating: Float!
    reviewCount: Int!
    responseHours: Int!
    completedDeals: Int!
    productCount: Int!
  }

  type Specification {
    label: String!
    value: String!
  }

  type ProductDetail {
    slug: String!
    title: String!
    supplierName: String!
    supplierSlug: String!
    location: String!
    categorySlug: String!
    categoryName: String!
    subcategoryName: String
    kind: String
    verifiedLevels: Int
    price: Float!
    currency: String!
    unit: String!
    moq: Float!
    moqUnit: String!
    incoterm: String!
    incotermPlace: String!
    documentsCount: Int!
    sampleAvailable: Boolean!
    description: String!
    "Sanitised rich-text HTML"
    descriptionHtml: String!
    originCountry: String!
    hsCode: String!
    leadTimeMinDays: Int!
    leadTimeMaxDays: Int!
    packing: String!
    paymentTerms: String!
    specifications: [Specification!]!
    certifications: [String!]!
    priceTiers: [PriceTier!]!
    documents: [ProductDocument!]!
    exporter: ExporterSummary!
    reviews: [Review!]!
    reviewCount: Int!
    related: [ProductCard!]!
  }

  type ExporterProfile {
    slug: String!
    name: String!
    city: String!
    countryName: String!
    countryCode: String!
    supplierType: String!
    yearsInBusiness: Int!
    memberSince: Int!
    verifiedLevels: Int
    rating: Float!
    reviewCount: Int!
    responseHours: Int!
    completedDeals: Int!
    productCount: Int!
    about: String!
    region: String!
    focus: [String!]!
    certifications: [String!]!
    products: [ProductCard!]!
    documents: [ProductDocument!]!
    reviews: [Review!]!
  }

  input ProductFilterInput {
    search: String
    "Category slugs"
    categories: [String!]
    "Sub-category slugs"
    subcategories: [String!]
    "Exact product slugs (a wishlist)"
    slugs: [String!]
    "Incoterm code, e.g. FOB"
    incoterm: String
    verifiedOnly: Boolean
    sampleOnly: Boolean
    documentsOnly: Boolean
    priceMin: Float
    priceMax: Float
    moqMin: Float
    moqMax: Float
    supplierTypes: [String!]
    minYears: Int
    "relevance, price-asc, price-desc or moq-asc"
    sort: String
    limit: Int
    offset: Int
  }

  type Query {
    health: HealthStatus!
    """
    The current user and active company. Requires authentication.
    """
    viewer: Viewer
    """
    Companies the caller is an active member of. Requires authentication.
    """
    myCompanies: [Company!]!
    """
    Site header menus and categories. Public.
    """
    navigation: Navigation!
    """
    Filter sidebar options with product counts. Public.
    """
    catalogFilters: CatalogFilters!
    """
    Filtered, paginated products. Public.
    """
    products(filter: ProductFilterInput): ProductPage!
    """
    One product with price tiers, documents, exporter, reviews and related products; null when unknown. Public.
    """
    product(slug: String!): ProductDetail
    """
    An exporter profile with its products, documents and reviews; null when unknown. Public.
    """
    exporter(slug: String!): ExporterProfile
    """
    The exporter directory: search, region and sort. Public.
    """
    exporters(filter: ExporterFilterInput): ExporterPage!
  }

  type Mutation {
    register(input: RegisterInput!): Boolean!
    login(input: LoginInput!): AuthPayload!
    """
    Rotates the refresh token; with companyId the new access token carries that company (active members only).
    """
    refresh(refreshToken: String!, companyId: ID): AuthPayload!
    logout(refreshToken: String!): Boolean!
    createCompany(input: CreateCompanyInput!): Company!
  }
`;

/**
 * Client operations that production allows (persisted-query allowlist). Frontend clients import these
 * documents, so what the browser can run is exactly what is listed here.
 */
export const OPERATIONS = {
  Health: /* GraphQL */ `
    query Health {
      health {
        status
        service
        version
      }
    }
  `,
  Viewer: /* GraphQL */ `
    query Viewer {
      viewer {
        userId
        companyId
        permissions
      }
    }
  `,
  MyCompanies: /* GraphQL */ `
    query MyCompanies {
      myCompanies {
        id
        legalName
        countryCode
        roleKey
      }
    }
  `,
  Register: /* GraphQL */ `
    mutation Register($input: RegisterInput!) {
      register(input: $input)
    }
  `,
  Login: /* GraphQL */ `
    mutation Login($input: LoginInput!) {
      login(input: $input) {
        accessToken
        refreshToken
      }
    }
  `,
  Refresh: /* GraphQL */ `
    mutation Refresh($refreshToken: String!, $companyId: ID) {
      refresh(refreshToken: $refreshToken, companyId: $companyId) {
        accessToken
        refreshToken
      }
    }
  `,
  Logout: /* GraphQL */ `
    mutation Logout($refreshToken: String!) {
      logout(refreshToken: $refreshToken)
    }
  `,
  CreateCompany: /* GraphQL */ `
    mutation CreateCompany($input: CreateCompanyInput!) {
      createCompany(input: $input) {
        id
        legalName
        countryCode
        roleKey
      }
    }
  `,
  Navigation: /* GraphQL */ `
    query Navigation {
      navigation {
        menus {
          key
          label
          surfaces
          columns {
            title
            tone
            items {
              title
              description
              href
            }
          }
        }
        categories {
          slug
          name
          icon
          productCount
          subcategories {
            slug
            name
          }
        }
      }
    }
  `,
  CatalogFilters: /* GraphQL */ `
    query CatalogFilters {
      catalogFilters {
        totalProducts
        categories {
          slug
          name
          icon
          productCount
        }
        incoterms {
          code
          name
          productCount
        }
        supplierTypes {
          value
          productCount
        }
      }
    }
  `,
  Products: /* GraphQL */ `
    query Products($filter: ProductFilterInput) {
      products(filter: $filter) {
        total
        items {
          ...ProductCardFields
        }
      }
    }
    fragment ProductCardFields on ProductCard {
      slug
      title
      supplierName
      supplierSlug
      location
      categorySlug
      categoryName
      kind
      verifiedLevels
      price
      currency
      unit
      moq
      moqUnit
      incoterm
      documentsCount
      sampleAvailable
    }
  `,
  Product: /* GraphQL */ `
    query Product($slug: String!) {
      product(slug: $slug) {
        slug
        title
        supplierName
        supplierSlug
        location
        categorySlug
        categoryName
        subcategoryName
        kind
        verifiedLevels
        price
        currency
        unit
        moq
        moqUnit
        incoterm
        incotermPlace
        documentsCount
        sampleAvailable
        description
        descriptionHtml
        originCountry
        hsCode
        leadTimeMinDays
        leadTimeMaxDays
        packing
        paymentTerms
        specifications {
          label
          value
        }
        certifications
        priceTiers {
          minQty
          maxQty
          unitPrice
        }
        documents {
          id
          name
          kind
          sizeLabel
          status
          note
        }
        exporter {
          slug
          name
          city
          countryName
          supplierType
          yearsInBusiness
          memberSince
          verifiedLevels
          rating
          reviewCount
          responseHours
          completedDeals
          productCount
        }
        reviews {
          buyerType
          buyerCountry
          rating
          body
        }
        reviewCount
        related {
          ...ProductCardFields
        }
      }
    }
    fragment ProductCardFields on ProductCard {
      slug
      title
      supplierName
      supplierSlug
      location
      categorySlug
      categoryName
      kind
      verifiedLevels
      price
      currency
      unit
      moq
      moqUnit
      incoterm
      documentsCount
      sampleAvailable
    }
  `,
  Exporter: /* GraphQL */ `
    query Exporter($slug: String!) {
      exporter(slug: $slug) {
        slug
        name
        city
        countryName
        countryCode
        supplierType
        yearsInBusiness
        memberSince
        verifiedLevels
        rating
        reviewCount
        responseHours
        completedDeals
        productCount
        about
        certifications
        products {
          ...ProductCardFields
        }
        documents {
          id
          name
          kind
          sizeLabel
          status
          note
        }
        reviews {
          buyerType
          buyerCountry
          rating
          body
        }
      }
    }
    fragment ProductCardFields on ProductCard {
      slug
      title
      supplierName
      supplierSlug
      location
      categorySlug
      categoryName
      kind
      verifiedLevels
      price
      currency
      unit
      moq
      moqUnit
      incoterm
      documentsCount
      sampleAvailable
    }
  `,
  Exporters: /* GraphQL */ `
    query Exporters($filter: ExporterFilterInput) {
      exporters(filter: $filter) {
        total
        verifiedTotal
        regions {
          name
          exporterCount
        }
        items {
          slug
          name
          city
          countryName
          region
          focus
          certifications
          supplierType
          yearsInBusiness
          memberSince
          verifiedLevels
          rating
          reviewCount
          responseHours
          completedDeals
          productCount
        }
      }
    }
  `,
} as const;
export type OperationName = keyof typeof OPERATIONS;

export const sha256Hash = (query: string): string => createHash('sha256').update(query, 'utf8').digest('hex');

/** sha256(query) → query, used by the gateway to resolve persisted queries. */
export function buildAllowlist(operations: Record<string, string> = OPERATIONS): Map<string, string> {
  return new Map(Object.values(operations).map((q) => [sha256Hash(q), q]));
}
