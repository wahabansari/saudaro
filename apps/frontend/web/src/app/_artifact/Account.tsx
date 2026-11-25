import { Icon } from '@/icons';
import { BrandLogo } from '@/components/ui/BrandLogo';
import { AccountBody } from './views/AccountBody';
import './account.css';

// Generated from the design canvas page "Account" by convert-artifact-v2. Do not hand-edit; re-run the generator.
export default function Account() {
  return (
    <>
      <a className="sa-skip" href="#main">
        Skip to content
      </a>
      <header className="sa-nav sa-nav--grid" style={{ background: "var(--white)" }}>
        <div className="wrap navbar-wrap navbar-grid">
          <a href="/" style={{ display: "flex", alignItems: "center" }}>
            <BrandLogo />
          </a>
          <nav aria-label="Primary" style={{ display: "flex", gap: "26px", justifyContent: "center" }}>
            <div className="sa-megawrap">
              <button type="button" className="sa-nav__link ic-row" aria-haspopup="true">
                <Icon name="grip" size={20} />
                Categories
                <Icon name="chevron-down-duo" size={20} />
              </button>
              <div className="sa-megamenu">
                <div className="sa-mega__panel">
                  <div>
                    <p className="sa-mega__col-title">
                      All categories
                    </p>
                    <a className="sa-mega__cat" href="/catalog" style={{ fontWeight: "600", marginBottom: "4px" }}>
                      <Icon name="grip" size={20} />
                      All categories
                    </a>
                    <div className="sa-mega__cats">
                      <div className="sa-mega__cat-wrap">
                        <a className="sa-mega__cat" href="/catalog">
                          <Icon name="package" size={20} />
                          Rice & Grains
                          <Icon name="chevron-right" size={20} />
                        </a>
                        <div className="sa-mega__flyout">
                          <div className="sa-mega__flyout-panel">
                            <p className="sa-mega__col-title" style={{ margin: "0 0 6px" }}>
                              Rice & Grains
                            </p>
                            <a href="/catalog">
                              Basmati rice
                            </a>
                            <a href="/catalog">
                              Parboiled rice
                            </a>
                            <a href="/catalog">
                              Wheat & maize
                            </a>
                            <a href="/catalog" style={{ color: "var(--link)", fontWeight: "500", marginTop: "4px" }}>
                              All Rice & Grains
                              <Icon name="arrow-right" size={20} />
                            </a>
                          </div>
                        </div>
                      </div>
                      <div className="sa-mega__cat-wrap">
                        <a className="sa-mega__cat" href="/catalog">
                          <Icon name="package" size={20} />
                          Spices & Herbs
                          <Icon name="chevron-right" size={20} />
                        </a>
                        <div className="sa-mega__flyout">
                          <div className="sa-mega__flyout-panel">
                            <p className="sa-mega__col-title" style={{ margin: "0 0 6px" }}>
                              Spices & Herbs
                            </p>
                            <a href="/catalog">
                              Chilli & paprika
                            </a>
                            <a href="/catalog">
                              Cumin & coriander
                            </a>
                            <a href="/catalog">
                              Turmeric
                            </a>
                            <a href="/catalog" style={{ color: "var(--link)", fontWeight: "500", marginTop: "4px" }}>
                              All Spices & Herbs
                              <Icon name="arrow-right" size={20} />
                            </a>
                          </div>
                        </div>
                      </div>
                      <div className="sa-mega__cat-wrap">
                        <a className="sa-mega__cat" href="/catalog">
                          <Icon name="factory" size={20} />
                          Textiles & Apparel
                          <Icon name="chevron-right" size={20} />
                        </a>
                        <div className="sa-mega__flyout">
                          <div className="sa-mega__flyout-panel">
                            <p className="sa-mega__col-title" style={{ margin: "0 0 6px" }}>
                              Textiles & Apparel
                            </p>
                            <a href="/catalog">
                              Woven fabric
                            </a>
                            <a href="/catalog">
                              Knitwear
                            </a>
                            <a href="/catalog">
                              Home textiles
                            </a>
                            <a href="/catalog" style={{ color: "var(--link)", fontWeight: "500", marginTop: "4px" }}>
                              All Textiles & Apparel
                              <Icon name="arrow-right" size={20} />
                            </a>
                          </div>
                        </div>
                      </div>
                      <div className="sa-mega__cat-wrap">
                        <a className="sa-mega__cat" href="/catalog">
                          <Icon name="truck" size={20} />
                          Leather & Footwear
                          <Icon name="chevron-right" size={20} />
                        </a>
                        <div className="sa-mega__flyout">
                          <div className="sa-mega__flyout-panel">
                            <p className="sa-mega__col-title" style={{ margin: "0 0 6px" }}>
                              Leather & Footwear
                            </p>
                            <a href="/catalog">
                              Finished leather
                            </a>
                            <a href="/catalog">
                              Safety footwear
                            </a>
                            <a href="/catalog">
                              Leather goods
                            </a>
                            <a href="/catalog" style={{ color: "var(--link)", fontWeight: "500", marginTop: "4px" }}>
                              All Leather & Footwear
                              <Icon name="arrow-right" size={20} />
                            </a>
                          </div>
                        </div>
                      </div>
                      <div className="sa-mega__cat-wrap">
                        <a className="sa-mega__cat" href="/catalog">
                          <Icon name="certificate" size={20} />
                          Pharma & Medical Supplies
                          <Icon name="chevron-right" size={20} />
                        </a>
                        <div className="sa-mega__flyout">
                          <div className="sa-mega__flyout-panel">
                            <p className="sa-mega__col-title" style={{ margin: "0 0 6px" }}>
                              Pharma & Medical Supplies
                            </p>
                            <a href="/catalog">
                              Generic medicines
                            </a>
                            <a href="/catalog">
                              PPE & consumables
                            </a>
                            <a href="/catalog">
                              Medical devices
                            </a>
                            <a href="/catalog" style={{ color: "var(--link)", fontWeight: "500", marginTop: "4px" }}>
                              All Pharma & Medical Supplies
                              <Icon name="arrow-right" size={20} />
                            </a>
                          </div>
                        </div>
                      </div>
                      <div className="sa-mega__cat-wrap">
                        <a className="sa-mega__cat" href="/catalog">
                          <Icon name="building" size={20} />
                          Construction Materials
                          <Icon name="chevron-right" size={20} />
                        </a>
                        <div className="sa-mega__flyout">
                          <div className="sa-mega__flyout-panel">
                            <p className="sa-mega__col-title" style={{ margin: "0 0 6px" }}>
                              Construction Materials
                            </p>
                            <a href="/catalog">
                              Cement & clinker
                            </a>
                            <a href="/catalog">
                              Tiles & marble
                            </a>
                            <a href="/catalog">
                              Steel & rebar
                            </a>
                            <a href="/catalog" style={{ color: "var(--link)", fontWeight: "500", marginTop: "4px" }}>
                              All Construction Materials
                              <Icon name="arrow-right" size={20} />
                            </a>
                          </div>
                        </div>
                      </div>
                      <div className="sa-mega__cat-wrap">
                        <a className="sa-mega__cat" href="/catalog">
                          <Icon name="gear" size={20} />
                          Industrial Machinery
                          <Icon name="chevron-right" size={20} />
                        </a>
                        <div className="sa-mega__flyout">
                          <div className="sa-mega__flyout-panel">
                            <p className="sa-mega__col-title" style={{ margin: "0 0 6px" }}>
                              Industrial Machinery
                            </p>
                            <a href="/catalog">
                              Textile machinery
                            </a>
                            <a href="/catalog">
                              Packaging machinery
                            </a>
                            <a href="/catalog">
                              Spare parts
                            </a>
                            <a href="/catalog" style={{ color: "var(--link)", fontWeight: "500", marginTop: "4px" }}>
                              All Industrial Machinery
                              <Icon name="arrow-right" size={20} />
                            </a>
                          </div>
                        </div>
                      </div>
                      <div className="sa-mega__cat-wrap">
                        <a className="sa-mega__cat" href="/catalog">
                          <Icon name="chart" size={20} />
                          Chemicals
                          <Icon name="chevron-right" size={20} />
                        </a>
                        <div className="sa-mega__flyout">
                          <div className="sa-mega__flyout-panel">
                            <p className="sa-mega__col-title" style={{ margin: "0 0 6px" }}>
                              Chemicals
                            </p>
                            <a href="/catalog">
                              Industrial chemicals
                            </a>
                            <a href="/catalog">
                              Dyes & pigments
                            </a>
                            <a href="/catalog">
                              Agro-chemicals
                            </a>
                            <a href="/catalog" style={{ color: "var(--link)", fontWeight: "500", marginTop: "4px" }}>
                              All Chemicals
                              <Icon name="arrow-right" size={20} />
                            </a>
                          </div>
                        </div>
                      </div>
                      <div className="sa-mega__cat-wrap">
                        <a className="sa-mega__cat" href="/catalog">
                          <Icon name="archive" size={20} />
                          Packaging & Printing
                          <Icon name="chevron-right" size={20} />
                        </a>
                        <div className="sa-mega__flyout">
                          <div className="sa-mega__flyout-panel">
                            <p className="sa-mega__col-title" style={{ margin: "0 0 6px" }}>
                              Packaging & Printing
                            </p>
                            <a href="/catalog">
                              Flexible packaging
                            </a>
                            <a href="/catalog">
                              Corrugated boxes
                            </a>
                            <a href="/catalog">
                              Labels & printing
                            </a>
                            <a href="/catalog" style={{ color: "var(--link)", fontWeight: "500", marginTop: "4px" }}>
                              All Packaging & Printing
                              <Icon name="arrow-right" size={20} />
                            </a>
                          </div>
                        </div>
                      </div>
                      <div className="sa-mega__cat-wrap">
                        <a className="sa-mega__cat" href="/catalog">
                          <Icon name="home" size={20} />
                          Furniture & Home Decor
                          <Icon name="chevron-right" size={20} />
                        </a>
                        <div className="sa-mega__flyout">
                          <div className="sa-mega__flyout-panel">
                            <p className="sa-mega__col-title" style={{ margin: "0 0 6px" }}>
                              Furniture & Home Decor
                            </p>
                            <a href="/catalog">
                              Office furniture
                            </a>
                            <a href="/catalog">
                              Outdoor furniture
                            </a>
                            <a href="/catalog">
                              Handicrafts
                            </a>
                            <a href="/catalog" style={{ color: "var(--link)", fontWeight: "500", marginTop: "4px" }}>
                              All Furniture & Home Decor
                              <Icon name="arrow-right" size={20} />
                            </a>
                          </div>
                        </div>
                      </div>
                      <div className="sa-mega__cat-wrap">
                        <a className="sa-mega__cat" href="/catalog">
                          <Icon name="heart" size={20} />
                          Beauty & Personal Care
                          <Icon name="chevron-right" size={20} />
                        </a>
                        <div className="sa-mega__flyout">
                          <div className="sa-mega__flyout-panel">
                            <p className="sa-mega__col-title" style={{ margin: "0 0 6px" }}>
                              Beauty & Personal Care
                            </p>
                            <a href="/catalog">
                              Skincare
                            </a>
                            <a href="/catalog">
                              Haircare
                            </a>
                            <a href="/catalog">
                              Essential oils
                            </a>
                            <a href="/catalog" style={{ color: "var(--link)", fontWeight: "500", marginTop: "4px" }}>
                              All Beauty & Personal Care
                              <Icon name="arrow-right" size={20} />
                            </a>
                          </div>
                        </div>
                      </div>
                      <div className="sa-mega__cat-wrap">
                        <a className="sa-mega__cat" href="/catalog">
                          <Icon name="store" size={20} />
                          Consumer Electronics
                          <Icon name="chevron-right" size={20} />
                        </a>
                        <div className="sa-mega__flyout">
                          <div className="sa-mega__flyout-panel">
                            <p className="sa-mega__col-title" style={{ margin: "0 0 6px" }}>
                              Consumer Electronics
                            </p>
                            <a href="/catalog">
                              Mobile accessories
                            </a>
                            <a href="/catalog">
                              Home appliances
                            </a>
                            <a href="/catalog">
                              Audio & wearables
                            </a>
                            <a href="/catalog" style={{ color: "var(--link)", fontWeight: "500", marginTop: "4px" }}>
                              All Consumer Electronics
                              <Icon name="arrow-right" size={20} />
                            </a>
                          </div>
                        </div>
                      </div>
                      <div className="sa-mega__cat-wrap">
                        <a className="sa-mega__cat" href="/catalog">
                          <Icon name="ship" size={20} />
                          Automotive & Transportation
                          <Icon name="chevron-right" size={20} />
                        </a>
                        <div className="sa-mega__flyout">
                          <div className="sa-mega__flyout-panel">
                            <p className="sa-mega__col-title" style={{ margin: "0 0 6px" }}>
                              Automotive & Transportation
                            </p>
                            <a href="/catalog">
                              Auto parts
                            </a>
                            <a href="/catalog">
                              Tyres & rubber
                            </a>
                            <a href="/catalog">
                              Batteries
                            </a>
                            <a href="/catalog" style={{ color: "var(--link)", fontWeight: "500", marginTop: "4px" }}>
                              All Automotive & Transportation
                              <Icon name="arrow-right" size={20} />
                            </a>
                          </div>
                        </div>
                      </div>
                      <div className="sa-mega__cat-wrap">
                        <a className="sa-mega__cat" href="/catalog">
                          <Icon name="star" size={20} />
                          Sports & Entertainment
                          <Icon name="chevron-right" size={20} />
                        </a>
                        <div className="sa-mega__flyout">
                          <div className="sa-mega__flyout-panel">
                            <p className="sa-mega__col-title" style={{ margin: "0 0 6px" }}>
                              Sports & Entertainment
                            </p>
                            <a href="/catalog">
                              Sportswear
                            </a>
                            <a href="/catalog">
                              Gym equipment
                            </a>
                            <a href="/catalog">
                              Outdoor gear
                            </a>
                            <a href="/catalog" style={{ color: "var(--link)", fontWeight: "500", marginTop: "4px" }}>
                              All Sports & Entertainment
                              <Icon name="arrow-right" size={20} />
                            </a>
                          </div>
                        </div>
                      </div>
                      <div className="sa-mega__cat-wrap">
                        <a className="sa-mega__cat" href="/catalog">
                          <Icon name="package" size={20} />
                          Toys & Hobbies
                          <Icon name="chevron-right" size={20} />
                        </a>
                        <div className="sa-mega__flyout">
                          <div className="sa-mega__flyout-panel">
                            <p className="sa-mega__col-title" style={{ margin: "0 0 6px" }}>
                              Toys & Hobbies
                            </p>
                            <a href="/catalog">
                              Educational toys
                            </a>
                            <a href="/catalog">
                              Outdoor toys
                            </a>
                            <a href="/catalog">
                              Hobby & craft
                            </a>
                            <a href="/catalog" style={{ color: "var(--link)", fontWeight: "500", marginTop: "4px" }}>
                              All Toys & Hobbies
                              <Icon name="arrow-right" size={20} />
                            </a>
                          </div>
                        </div>
                      </div>
                      <div className="sa-mega__cat-wrap">
                        <a className="sa-mega__cat" href="/catalog">
                          <Icon name="certificate" size={20} />
                          Jewelry & Accessories
                          <Icon name="chevron-right" size={20} />
                        </a>
                        <div className="sa-mega__flyout">
                          <div className="sa-mega__flyout-panel">
                            <p className="sa-mega__col-title" style={{ margin: "0 0 6px" }}>
                              Jewelry & Accessories
                            </p>
                            <a href="/catalog">
                              Gemstones
                            </a>
                            <a href="/catalog">
                              Fashion jewelry
                            </a>
                            <a href="/catalog">
                              Bags & wallets
                            </a>
                            <a href="/catalog" style={{ color: "var(--link)", fontWeight: "500", marginTop: "4px" }}>
                              All Jewelry & Accessories
                              <Icon name="arrow-right" size={20} />
                            </a>
                          </div>
                        </div>
                      </div>
                      <div className="sa-mega__cat-wrap">
                        <a className="sa-mega__cat" href="/catalog">
                          <Icon name="factory" size={20} />
                          Metals & Minerals
                          <Icon name="chevron-right" size={20} />
                        </a>
                        <div className="sa-mega__flyout">
                          <div className="sa-mega__flyout-panel">
                            <p className="sa-mega__col-title" style={{ margin: "0 0 6px" }}>
                              Metals & Minerals
                            </p>
                            <a href="/catalog">
                              Copper & brass
                            </a>
                            <a href="/catalog">
                              Marble & granite
                            </a>
                            <a href="/catalog">
                              Scrap metal
                            </a>
                            <a href="/catalog" style={{ color: "var(--link)", fontWeight: "500", marginTop: "4px" }}>
                              All Metals & Minerals
                              <Icon name="arrow-right" size={20} />
                            </a>
                          </div>
                        </div>
                      </div>
                      <div className="sa-mega__cat-wrap">
                        <a className="sa-mega__cat" href="/catalog">
                          <Icon name="globe" size={20} />
                          Agriculture & Fresh Produce
                          <Icon name="chevron-right" size={20} />
                        </a>
                        <div className="sa-mega__flyout">
                          <div className="sa-mega__flyout-panel">
                            <p className="sa-mega__col-title" style={{ margin: "0 0 6px" }}>
                              Agriculture & Fresh Produce
                            </p>
                            <a href="/catalog">
                              Fresh fruit
                            </a>
                            <a href="/catalog">
                              Vegetables
                            </a>
                            <a href="/catalog">
                              Seeds & grains
                            </a>
                            <a href="/catalog" style={{ color: "var(--link)", fontWeight: "500", marginTop: "4px" }}>
                              All Agriculture & Fresh Produce
                              <Icon name="arrow-right" size={20} />
                            </a>
                          </div>
                        </div>
                      </div>
                      <div className="sa-mega__cat-wrap">
                        <a className="sa-mega__cat" href="/catalog">
                          <Icon name="archive" size={20} />
                          Energy & Renewables
                          <Icon name="chevron-right" size={20} />
                        </a>
                        <div className="sa-mega__flyout">
                          <div className="sa-mega__flyout-panel">
                            <p className="sa-mega__col-title" style={{ margin: "0 0 6px" }}>
                              Energy & Renewables
                            </p>
                            <a href="/catalog">
                              Solar equipment
                            </a>
                            <a href="/catalog">
                              LED lighting
                            </a>
                            <a href="/catalog">
                              Batteries & storage
                            </a>
                            <a href="/catalog" style={{ color: "var(--link)", fontWeight: "500", marginTop: "4px" }}>
                              All Energy & Renewables
                              <Icon name="arrow-right" size={20} />
                            </a>
                          </div>
                        </div>
                      </div>
                      <div className="sa-mega__cat-wrap">
                        <a className="sa-mega__cat" href="/catalog">
                          <Icon name="building" size={20} />
                          Office & Stationery
                          <Icon name="chevron-right" size={20} />
                        </a>
                        <div className="sa-mega__flyout">
                          <div className="sa-mega__flyout-panel">
                            <p className="sa-mega__col-title" style={{ margin: "0 0 6px" }}>
                              Office & Stationery
                            </p>
                            <a href="/catalog">
                              Paper products
                            </a>
                            <a href="/catalog">
                              Writing instruments
                            </a>
                            <a href="/catalog">
                              Office supplies
                            </a>
                            <a href="/catalog" style={{ color: "var(--link)", fontWeight: "500", marginTop: "4px" }}>
                              All Office & Stationery
                              <Icon name="arrow-right" size={20} />
                            </a>
                          </div>
                        </div>
                      </div>
                    </div>
                    <a className="sa-mega__viewall" href="/catalog">
                      <Icon name="grip" size={20} />
                      View all categories
                      <Icon name="arrow-right" size={20} />
                    </a>
                  </div>
                  <div className="sa-mega__side">
                    <div className="sa-mega__group">
                      <p className="sa-mega__col-title">
                        For buyers
                      </p>
                      <a href="/rfqs/new">
                        Post an RFQ
                      </a>
                      <a href="/catalog">
                        Browse the catalog
                      </a>
                      <a href="/catalog">
                        How sourcing works
                      </a>
                      <a href="/catalog">
                        Trade assurance
                      </a>
                    </div>
                    <div className="sa-mega__group">
                      <p className="sa-mega__col-title">
                        For exporters
                      </p>
                      <a href="/register">
                        Create an exporter profile
                      </a>
                      <a href="/catalog">
                        Verification process
                      </a>
                      <a href="/rfqs/new">
                        Respond to RFQs
                      </a>
                      <a href="/catalog">
                        Seller fees
                      </a>
                    </div>
                    <div className="sa-mega__group">
                      <p className="sa-mega__col-title">
                        Resources
                      </p>
                      <a href="/catalog">
                        Trust &amp; verification
                      </a>
                      <a href="/catalog">
                        Incoterms guide
                      </a>
                      <a href="/catalog">
                        Help center
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="sa-megawrap">
              <button type="button" className="sa-nav__link ic-row" aria-haspopup="true">
                Catalog
                <Icon name="chevron-down-duo" size={20} />
              </button>
              <div className="sa-megamenu sa-dropmenu">
                <div className="sa-mega__panel">
                  <div className="sa-mega__group">
                    <a href="/catalog">
                      All products
                    </a>
                    <a href="/catalog">
                      Verified exporters only
                    </a>
                    <a href="/rfqs">
                      Trending RFQs
                    </a>
                    <a href="/catalog">
                      New arrivals
                    </a>
                    <a href="/catalog">
                      Compare suppliers
                    </a>
                    <a href="/catalog">
                      Saved searches
                    </a>
                  </div>
                </div>
              </div>
            </div>
            <div className="sa-megawrap">
              <button type="button" className="sa-nav__link ic-row" aria-haspopup="true">
                Exporters
                <Icon name="chevron-down-duo" size={20} />
              </button>
              <div className="sa-megamenu sa-dropmenu">
                <div className="sa-mega__panel">
                  <div className="sa-mega__group">
                    <a href="/exporters/indus-rice-mills">
                      All exporters
                    </a>
                    <a href="/exporters/indus-rice-mills">
                      Top rated exporters
                    </a>
                    <a href="/register">
                      Become a verified exporter
                    </a>
                    <a href="/catalog">
                      Verification levels explained
                    </a>
                    <a href="/exporters/indus-rice-mills">
                      Exporter directory by region
                    </a>
                    <a href="/catalog">
                      Request a sample
                    </a>
                  </div>
                </div>
              </div>
            </div>
            <div className="sa-megawrap">
              <button type="button" className="sa-nav__link ic-row" aria-haspopup="true">
                RFQs
                <Icon name="chevron-down-duo" size={20} />
              </button>
              <div className="sa-megamenu sa-dropmenu">
                <div className="sa-mega__panel">
                  <div className="sa-mega__group">
                    <a href="/rfqs">
                      My RFQs
                    </a>
                    <a href="/rfqs/new">
                      Post a new RFQ
                    </a>
                    <a href="/catalog">
                      RFQ templates
                    </a>
                    <a href="/catalog">
                      Draft RFQs
                    </a>
                    <a href="/catalog">
                      Quotation history
                    </a>
                    <a href="/catalog">
                      Closed RFQs
                    </a>
                  </div>
                </div>
              </div>
            </div>
            <div className="sa-megawrap">
              <button type="button" className="sa-nav__link ic-row" aria-haspopup="true">
                Negotiations
                <Icon name="chevron-down-duo" size={20} />
              </button>
              <div className="sa-megamenu sa-dropmenu">
                <div className="sa-mega__panel">
                  <div className="sa-mega__group">
                    <a href="/negotiation">
                      Active negotiations
                    </a>
                    <a href="/catalog">
                      Awaiting my response
                    </a>
                    <a href="/negotiation">
                      Negotiation guidelines
                    </a>
                    <a href="/catalog">
                      Dispute resolution
                    </a>
                    <a href="/catalog">
                      Completed deals
                    </a>
                  </div>
                </div>
              </div>
            </div>
            <div className="sa-megawrap">
              <button type="button" className="sa-nav__link ic-row" aria-haspopup="true">
                Tracking
                <Icon name="chevron-down-duo" size={20} />
              </button>
              <div className="sa-megamenu sa-dropmenu">
                <div className="sa-mega__panel">
                  <div className="sa-mega__group">
                    <a href="/catalog">
                      All shipments
                    </a>
                    <a href="/catalog">
                      In production
                    </a>
                    <a href="/catalog">
                      In transit
                    </a>
                    <a href="/catalog">
                      Customs documents
                    </a>
                    <a href="/catalog">
                      Delivery exceptions
                    </a>
                    <a href="/catalog">
                      Delivered
                    </a>
                  </div>
                </div>
              </div>
            </div>
            <div className="sa-megawrap">
              <button type="button" className="sa-nav__link ic-row" aria-haspopup="true">
                Help
                <Icon name="chevron-down-duo" size={20} />
              </button>
              <div className="sa-megamenu sa-dropmenu">
                <div className="sa-mega__panel">
                  <div className="sa-mega__group">
                    <a href="/catalog">
                      Help center
                    </a>
                    <a href="/catalog">
                      Contact support
                    </a>
                    <a href="/catalog">
                      Incoterms guide
                    </a>
                    <a href="/catalog">
                      Shipping & customs help
                    </a>
                    <a href="/account">
                      Account help
                    </a>
                    <a href="/catalog">
                      FAQs
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </nav>
          <div style={{ display: "flex", gap: "10px", alignItems: "center", justifyContent: "flex-end" }}>
            <a href="/catalog" className="sa-iconbtn" aria-label="Notifications">
              <Icon name="bell" size={20} />
            </a>
            <a href="/catalog" aria-label="Account">
              <span className="sa-avatar">
                MW
              </span>
            </a>
          </div>
        </div>
      </header>
      <main id="main" data-managed="true">
        <AccountBody />
      </main>
      <footer className="sa-footer">
        <div className="wrap" style={{ display: "flex", gap: "56px", flexWrap: "wrap", alignItems: "flex-start", justifyContent: "space-between" }}>
          <div style={{ maxWidth: "300px", display: "grid", gap: "12px" }}>
            <BrandLogo />
            <span>
              Find verified exporters, request quotations and negotiate with every document in one place.
            </span>
            <div style={{ display: "flex", gap: "10px" }}>
              <span className="sa-iconbtn sa-iconbtn--sm" style={{ pointerEvents: "none" }}>
                <Icon name="globe" size={20} />
              </span>
              <span className="sa-iconbtn sa-iconbtn--sm" style={{ pointerEvents: "none" }}>
                <Icon name="mail" size={20} />
              </span>
            </div>
          </div>
          <div style={{ display: "flex", gap: "56px", flexWrap: "wrap" }}>
            <span style={{ display: "grid", gap: "10px" }}>
              <strong style={{ color: "var(--chrome-text)" }}>
                Marketplace
              </strong>
              <a href="/catalog">
                Catalog
              </a>
              <a href="/exporters/indus-rice-mills">
                Exporters
              </a>
              <a href="/rfqs/new">
                Post an RFQ
              </a>
              <a href="#">
                How it works
              </a>
            </span>
            <span style={{ display: "grid", gap: "10px" }}>
              <strong style={{ color: "var(--chrome-text)" }}>
                Company
              </strong>
              <a href="#">
                About
              </a>
              <a href="#">
                Trust and verification
              </a>
              <a href="#">
                Contact
              </a>
            </span>
            <span style={{ display: "grid", gap: "10px" }}>
              <strong style={{ color: "var(--chrome-text)" }}>
                Legal
              </strong>
              <a href="#">
                Privacy
              </a>
              <a href="#">
                Terms
              </a>
              <a href="/settings">
                Security
              </a>
            </span>
          </div>
        </div>
        <div className="wrap" style={{ marginTop: "32px", paddingTop: "24px", borderTop: "1px solid var(--grey-200)", display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: "12px" }}>
          <span>
            &copy; 2026 SAUDARO. All rights reserved.
          </span>
          <span>
            Made for importers and exporters trading with proof.
          </span>
        </div>
      </footer>
    </>
  );
}
