import { Icon } from '@/icons';
import { BrandLogo } from '@/components/ui/BrandLogo';
import './home.css';

// Generated from the design canvas page "Home" by convert-artifact-v2. Do not hand-edit; re-run the generator.
export default function Home() {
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
                How it works
                <Icon name="chevron-down-duo" size={20} />
              </button>
              <div className="sa-megamenu sa-dropmenu">
                <div className="sa-mega__panel">
                  <div className="sa-mega__group">
                    <a href="/catalog">
                      For importers
                    </a>
                    <a href="/catalog">
                      For exporters
                    </a>
                    <a href="/catalog">
                      Trade assurance
                    </a>
                    <a href="/catalog">
                      Pricing & fees
                    </a>
                    <a href="/catalog">
                      Safety & disputes
                    </a>
                    <a href="/catalog">
                      FAQs
                    </a>
                  </div>
                </div>
              </div>
            </div>
            <div className="sa-megawrap">
              <button type="button" className="sa-nav__link ic-row" aria-haspopup="true">
                Trust & verification
                <Icon name="chevron-down-duo" size={20} />
              </button>
              <div className="sa-megamenu sa-dropmenu">
                <div className="sa-mega__panel">
                  <div className="sa-mega__group">
                    <a href="/catalog">
                      Verification levels
                    </a>
                    <a href="/catalog">
                      Trade assurance
                    </a>
                    <a href="/catalog">
                      Document checks
                    </a>
                    <a href="/catalog">
                      Verified badges explained
                    </a>
                    <a href="/catalog">
                      Appeal a decision
                    </a>
                    <a href="/catalog">
                      Report an issue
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
            <a className="sa-btn sa-btn--text sa-btn--sm" href="/login">
              Sign in
            </a>
            <a className="sa-btn sa-btn--sm" href="/rfqs/new">
              <Icon name="plus" size={20} />
              Post an RFQ
            </a>
          </div>
        </div>
      </header>
      <main id="main">
        <section className="sa-ground-light" style={{ padding: "0", position: "relative", overflow: "hidden" }}>
          <div className="hero-anim">
            <span />
            <span />
            <span />
          </div>
          <div className="wrap" style={{ display: "grid", gridTemplateColumns: "1.1fr 0.9fr", gap: "48px", alignItems: "center", padding: "56px 0 48px", position: "relative", zIndex: "1" }}>
            <div>
              <span className="sa-badge sa-badge--lg ic-row">
                <Icon name="verified" size={20} />
                Built for document-verified B2B trade
              </span>
              <h1 style={{ marginTop: "18px", maxWidth: "17ch", fontSize: "38px", lineHeight: "44px" }}>
                Source overseas without the paperwork risk.
              </h1>
              <p style={{ font: "400 17px/27px var(--font-sans)", color: "var(--grey-600)", maxWidth: "48ch", margin: "16px 0 26px" }}>
                Importers post one RFQ and get priced, document-backed quotations from exporters who are verified down to the certificate. Exporters get matched to buyers who are ready to close.
              </p>
              <div className="btn-row" style={{ flexWrap: "wrap" }}>
                <a className="sa-btn sa-btn--lg" href="/rfqs/new">
                  <Icon name="send" size={20} />
                  Post an RFQ — free
                </a>
                <a className="sa-btn sa-btn--outline sa-btn--lg" href="/catalog">
                  Browse the catalog
                </a>
              </div>
              <div style={{ display: "flex", gap: "24px", marginTop: "36px", flexWrap: "wrap" }}>
                <span className="ic-row" style={{ color: "var(--grey-700)", font: "500 14px/20px var(--font-sans)" }}>
                  <Icon name="shield" size={20} />
                  Document-verified exporters
                </span>
                <span className="ic-row" style={{ color: "var(--grey-700)", font: "500 14px/20px var(--font-sans)" }}>
                  <Icon name="globe" size={20} />
                  All 11 Incoterms® supported
                </span>
                <span className="ic-row" style={{ color: "var(--grey-700)", font: "500 14px/20px var(--font-sans)" }}>
                  <Icon name="lock" size={20} />
                  Encrypted negotiation thread
                </span>
              </div>
            </div>
            <div style={{ position: "relative" }}>
              <div className="sa-card" style={{ background: "#fff", maxWidth: "360px", marginLeft: "auto", boxShadow: "0 16px 40px rgba(31,76,158,.14)" }}>
                <span className="sa-mono" style={{ font: "400 12px/16px var(--font-mono)", color: "var(--grey-500)" }}>
                  RFQ-2026-00418
                </span>
                <h3 style={{ font: "600 18px/26px var(--font-sans)", margin: "6px 0 10px" }}>
                  Basmati rice, 500 MT, bi-monthly
                </h3>
                <div style={{ display: "flex", gap: "8px", flexWrap: "wrap", marginBottom: "14px" }}>
                  <span className="sa-badge sa-badge--outline sa-mono">
                    500 MT
                  </span>
                  <span className="sa-badge sa-badge--outline sa-mono">
                    CIF · Jebel Ali
                  </span>
                  <span className="sa-badge sa-badge--warning ic-row">
                    <Icon name="clock" size={20} />
                    Closes in 2 days
                  </span>
                </div>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <span className="sa-muted" style={{ font: "400 14px/20px var(--font-sans)" }}>
                    Gulf Foods Trading · 7 quotations
                  </span>
                </div>
              </div>
              <div className="sa-card" style={{ background: "#fff", maxWidth: "280px", marginTop: "-24px", marginRight: "44px", boxShadow: "0 14px 34px rgba(31,76,158,.12)" }}>
                <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                  <span className="sa-avatar sa-avatar--sq">
                    AN
                  </span>
                  <div>
                    <div style={{ font: "600 14px/20px var(--font-sans)" }}>
                      Al Noor Foods
                    </div>
                    <span className="sa-badge sa-badge--success ic-row" style={{ marginTop: "2px" }}>
                      <Icon name="shield" size={20} />
                      Verified · 4 levels
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
        <div style={{ padding: "28px 0", background: "#fff", borderBottom: "1px solid var(--grey-200)" }}>
          <div className="wrap" style={{ display: "grid", gap: "14px" }}>
            <span className="sa-muted" style={{ font: "500 13px/18px var(--font-sans)", letterSpacing: ".04em", textTransform: "uppercase" }}>
              Categories you can source on SAUDARO
            </span>
          </div>
          <div className="marquee">
            <div className="marquee__track">
              <span className="cat-pill">
                <Icon name="package" size={20} />
                Rice & Grains
              </span>
              <span className="cat-pill">
                <Icon name="package" size={20} />
                Spices & Herbs
              </span>
              <span className="cat-pill">
                <Icon name="factory" size={20} />
                Textiles & Apparel
              </span>
              <span className="cat-pill">
                <Icon name="truck" size={20} />
                Leather & Footwear
              </span>
              <span className="cat-pill">
                <Icon name="certificate" size={20} />
                Pharma & Medical Supplies
              </span>
              <span className="cat-pill">
                <Icon name="building" size={20} />
                Construction Materials
              </span>
              <span className="cat-pill">
                <Icon name="gear" size={20} />
                Industrial Machinery
              </span>
              <span className="cat-pill">
                <Icon name="chart" size={20} />
                Chemicals
              </span>
              <span className="cat-pill">
                <Icon name="archive" size={20} />
                Packaging & Printing
              </span>
              <span className="cat-pill">
                <Icon name="home" size={20} />
                Furniture & Home Decor
              </span>
              <span className="cat-pill">
                <Icon name="heart" size={20} />
                Beauty & Personal Care
              </span>
              <span className="cat-pill">
                <Icon name="store" size={20} />
                Consumer Electronics
              </span>
              <span className="cat-pill">
                <Icon name="ship" size={20} />
                Automotive & Transportation
              </span>
              <span className="cat-pill">
                <Icon name="star" size={20} />
                Sports & Entertainment
              </span>
              <span className="cat-pill">
                <Icon name="package" size={20} />
                Toys & Hobbies
              </span>
              <span className="cat-pill">
                <Icon name="certificate" size={20} />
                Jewelry & Accessories
              </span>
              <span className="cat-pill">
                <Icon name="factory" size={20} />
                Metals & Minerals
              </span>
              <span className="cat-pill">
                <Icon name="globe" size={20} />
                Agriculture & Fresh Produce
              </span>
              <span className="cat-pill">
                <Icon name="archive" size={20} />
                Energy & Renewables
              </span>
              <span className="cat-pill">
                <Icon name="building" size={20} />
                Office & Stationery
              </span>
              <span className="cat-pill">
                <Icon name="package" size={20} />
                Rice & Grains
              </span>
              <span className="cat-pill">
                <Icon name="package" size={20} />
                Spices & Herbs
              </span>
              <span className="cat-pill">
                <Icon name="factory" size={20} />
                Textiles & Apparel
              </span>
              <span className="cat-pill">
                <Icon name="truck" size={20} />
                Leather & Footwear
              </span>
              <span className="cat-pill">
                <Icon name="certificate" size={20} />
                Pharma & Medical Supplies
              </span>
              <span className="cat-pill">
                <Icon name="building" size={20} />
                Construction Materials
              </span>
              <span className="cat-pill">
                <Icon name="gear" size={20} />
                Industrial Machinery
              </span>
              <span className="cat-pill">
                <Icon name="chart" size={20} />
                Chemicals
              </span>
              <span className="cat-pill">
                <Icon name="archive" size={20} />
                Packaging & Printing
              </span>
              <span className="cat-pill">
                <Icon name="home" size={20} />
                Furniture & Home Decor
              </span>
              <span className="cat-pill">
                <Icon name="heart" size={20} />
                Beauty & Personal Care
              </span>
              <span className="cat-pill">
                <Icon name="store" size={20} />
                Consumer Electronics
              </span>
              <span className="cat-pill">
                <Icon name="ship" size={20} />
                Automotive & Transportation
              </span>
              <span className="cat-pill">
                <Icon name="star" size={20} />
                Sports & Entertainment
              </span>
              <span className="cat-pill">
                <Icon name="package" size={20} />
                Toys & Hobbies
              </span>
              <span className="cat-pill">
                <Icon name="certificate" size={20} />
                Jewelry & Accessories
              </span>
              <span className="cat-pill">
                <Icon name="factory" size={20} />
                Metals & Minerals
              </span>
              <span className="cat-pill">
                <Icon name="globe" size={20} />
                Agriculture & Fresh Produce
              </span>
              <span className="cat-pill">
                <Icon name="archive" size={20} />
                Energy & Renewables
              </span>
              <span className="cat-pill">
                <Icon name="building" size={20} />
                Office & Stationery
              </span>
            </div>
          </div>
        </div>
        <section style={{ padding: "80px 0", background: "var(--primary-50)", borderTop: "1px solid var(--grey-100)" }}>
          <div className="wrap">
            <div style={{ maxWidth: "620px", margin: "0 auto 40px", textAlign: "center" }}>
              <h2 style={{ margin: "0 0 10px" }}>
                How SAUDARO works
              </h2>
              <p className="sa-muted" style={{ margin: "0", font: "400 17px/26px var(--font-sans)" }}>
                Three steps from request to confirmed deal.
              </p>
            </div>
            <div className="grid-3">
              <div style={{ display: "flex", gap: "18px" }}>
                <div className="step-ic">
                  <Icon name="send" size={20} />
                </div>
                <div>
                  <h3 style={{ font: "600 19px/26px var(--font-sans)", margin: "0 0 6px" }}>
                    1. Post an RFQ
                  </h3>
                  <p className="sa-muted" style={{ margin: "0", font: "400 15px/23px var(--font-sans)" }}>
                    Product, quantity, incoterm and deadline. Attach the specs you need met — it takes under 3 minutes.
                  </p>
                </div>
              </div>
              <div style={{ display: "flex", gap: "18px" }}>
                <div className="step-ic">
                  <Icon name="handshake" size={20} />
                </div>
                <div>
                  <h3 style={{ font: "600 19px/26px var(--font-sans)", margin: "0 0 6px" }}>
                    2. Compare quotations
                  </h3>
                  <p className="sa-muted" style={{ margin: "0", font: "400 15px/23px var(--font-sans)" }}>
                    Verified exporters respond with price, terms and sample documents already attached — no chasing for certificates.
                  </p>
                </div>
              </div>
              <div style={{ display: "flex", gap: "18px" }}>
                <div className="step-ic">
                  <Icon name="shield" size={20} />
                </div>
                <div>
                  <h3 style={{ font: "600 19px/26px var(--font-sans)", margin: "0 0 6px" }}>
                    3. Negotiate and confirm
                  </h3>
                  <p className="sa-muted" style={{ margin: "0", font: "400 15px/23px var(--font-sans)" }}>
                    Counter-offer in one thread, full document trail attached, until both sides accept.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>
        <section style={{ padding: "80px 0", background: "#fff", borderTop: "1px solid var(--grey-100)" }}>
          <div className="wrap">
            <div style={{ maxWidth: "620px", margin: "0 auto 40px", textAlign: "center" }}>
              <h2 style={{ margin: "0 0 10px" }}>
                Built for both sides of the trade
              </h2>
              <p className="sa-muted" style={{ margin: "0", font: "400 17px/26px var(--font-sans)" }}>
                Whichever side you source from, SAUDARO is built around getting you to a confirmed, document-backed deal faster.
              </p>
            </div>
            <div className="grid-2" style={{ gap: "24px" }}>
              <div className="sa-card" style={{ background: "#fff", padding: "36px", display: "grid", gap: "18px", borderColor: "var(--grey-200)" }}>
                <div className="step-ic">
                  <Icon name="send" size={20} />
                </div>
                <span className="sa-badge sa-badge--outline ic-row" style={{ width: "fit-content" }}>
                  <Icon name="package" size={20} />
                  For importers
                </span>
                <h3 style={{ fontSize: "23px", lineHeight: "30px", margin: "0" }}>
                  Stop chasing documents before you can even compare prices.
                </h3>
                <ul style={{ margin: "0", padding: "0", listStyle: "none", display: "grid", gap: "12px" }}>
                  <li className="ic-row" style={{ alignItems: "flex-start", gap: "10px", font: "400 15px/23px var(--font-sans)" }}>
                    <Icon name="ok" size={20} />
                    <span>
                      One RFQ reaches every exporter who can actually fulfil it
                    </span>
                  </li>
                  <li className="ic-row" style={{ alignItems: "flex-start", gap: "10px", font: "400 15px/23px var(--font-sans)" }}>
                    <Icon name="ok" size={20} />
                    <span>
                      Every quotation arrives with certificates and sample documents attached
                    </span>
                  </li>
                  <li className="ic-row" style={{ alignItems: "flex-start", gap: "10px", font: "400 15px/23px var(--font-sans)" }}>
                    <Icon name="ok" size={20} />
                    <span>
                      Negotiate and track the shipment in the same thread, start to finish
                    </span>
                  </li>
                </ul>
                <div className="sa-card" style={{ background: "#fff", display: "grid", gap: "10px", boxShadow: "0 10px 28px rgba(31,76,158,.10)" }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                    <span className="sa-mono" style={{ font: "400 11px/16px var(--font-mono)", color: "var(--grey-500)" }}>
                      RFQ-2026-00418
                    </span>
                    <span className="sa-badge sa-badge--info">
                      7 quotations
                    </span>
                  </div>
                  <strong style={{ font: "600 15px/20px var(--font-sans)" }}>
                    Basmati rice, 500 MT
                  </strong>
                  <div style={{ display: "flex", gap: "6px" }}>
                    <span className="sa-badge sa-badge--outline sa-mono">
                      CIF
                    </span>
                    <span className="sa-badge sa-badge--outline sa-mono">
                      Jebel Ali
                    </span>
                  </div>
                </div>
                <a className="sa-btn" style={{ width: "fit-content" }} href="/rfqs/new">
                  Post your first RFQ
                  <Icon name="arrow-right" size={20} />
                </a>
              </div>
              <div className="sa-card" style={{ background: "linear-gradient(135deg,var(--primary-700),var(--primary-950) 75%)", color: "#fff", padding: "36px", display: "grid", gap: "18px", borderColor: "var(--primary-950)", position: "relative", overflow: "hidden" }}>
                <div className="hero-anim" style={{ opacity: ".7" }}>
                  <span />
                  <span />
                  <span />
                </div>
                <div className="step-ic" style={{ background: "rgba(255,255,255,.14)", color: "#fff", position: "relative", zIndex: "1" }}>
                  <Icon name="factory" size={20} />
                </div>
                <span className="sa-badge ic-row" style={{ width: "fit-content", background: "rgba(255,255,255,.14)", color: "#fff", borderColor: "rgba(255,255,255,.24)" }}>
                  <Icon name="store" size={20} />
                  For exporters
                </span>
                <h3 style={{ fontSize: "23px", lineHeight: "30px", margin: "0", color: "#fff" }}>
                  Get matched to buyers who are ready to place the order.
                </h3>
                <ul style={{ margin: "0", padding: "0", listStyle: "none", display: "grid", gap: "12px" }}>
                  <li className="ic-row" style={{ alignItems: "flex-start", gap: "10px", font: "400 15px/23px var(--font-sans)", color: "#fff" }}>
                    <Icon name="ok" size={20} />
                    <span>
                      List once, get discovered by importers actively sourcing your category
                    </span>
                  </li>
                  <li className="ic-row" style={{ alignItems: "flex-start", gap: "10px", font: "400 15px/23px var(--font-sans)", color: "#fff" }}>
                    <Icon name="ok" size={20} />
                    <span>
                      Quote with your certificates pre-attached — no re-uploading per deal
                    </span>
                  </li>
                  <li className="ic-row" style={{ alignItems: "flex-start", gap: "10px", font: "400 15px/23px var(--font-sans)", color: "#fff" }}>
                    <Icon name="ok" size={20} />
                    <span>
                      Build a verification score that puts you ahead in every search
                    </span>
                  </li>
                </ul>
                <div className="sa-card" style={{ background: "#fff", display: "grid", gap: "10px", boxShadow: "0 10px 28px rgba(31,76,158,.10)" }}>
                  <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                    <span className="sa-avatar sa-avatar--sq">
                      AN
                    </span>
                    <div>
                      <strong style={{ font: "600 14px/20px var(--font-sans)", display: "block" }}>
                        Al Noor Foods
                      </strong>
                      <span className="sa-badge sa-badge--success" style={{ marginTop: "2px" }}>
                        Verified · 4 levels
                      </span>
                    </div>
                  </div>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", font: "400 13px/18px var(--font-sans)", color: "var(--grey-600)" }}>
                    <span>
                      Document readiness
                    </span>
                    <span className="sa-mono" style={{ fontWeight: "700", color: "var(--primary-900)" }}>
                      8 / 8
                    </span>
                  </div>
                </div>
                <a className="sa-btn sa-btn--inverse" style={{ width: "fit-content" }} href="/products">
                  List your products
                  <Icon name="arrow-right" size={20} />
                </a>
              </div>
            </div>
          </div>
        </section>
        <section style={{ padding: "80px 0", background: "var(--grey-50)", borderTop: "1px solid var(--grey-100)" }}>
          <div className="wrap">
            <div style={{ maxWidth: "620px", margin: "0 auto 40px", textAlign: "center" }}>
              <h2 style={{ margin: "0 0 10px" }}>
                Featured products
              </h2>
              <p className="sa-muted" style={{ margin: "0", font: "400 17px/26px var(--font-sans)" }}>
                Fresh listings from verified exporters this week.
              </p>
            </div>
            <div className="grid-4">
              <div className="featured-wrap">
                <span className="featured-ribbon">
                  <Icon name="star" size={20} />
                  Featured
                </span>
                <a href="/catalog/basmati-rice-1121-steam" className="sa-card sa-card--flush sa-card--link" style={{ padding: "0", textDecoration: "none" }}>
                  <div className="sa-card__media">
                    <Icon name="package" size={20} />
                  </div>
                  <div className="sa-card__body">
                    <span className="sa-badge sa-badge--success ic-row">
                      <Icon name="shield" size={20} />
                      Verified · 4 levels
                    </span>
                    <h3 style={{ font: "600 18px/26px var(--font-sans)", margin: "2px 0 0" }}>
                      Basmati Rice 1121 Steam
                    </h3>
                    <span className="sa-muted" style={{ font: "400 14px/20px var(--font-sans)" }}>
                      Al Noor Foods · Lahore, Pakistan
                    </span>
                    <div className="sa-mono" style={{ font: "600 16px/24px var(--font-mono)", marginTop: "2px" }}>
                      From USD 1,180 / MT
                    </div>
                    <div style={{ display: "flex", gap: "8px", flexWrap: "wrap", marginTop: "4px" }}>
                      <span className="sa-badge sa-badge--outline sa-mono">
                        MOQ 25 MT
                      </span>
                      <span className="sa-badge sa-badge--outline sa-mono">
                        FOB
                      </span>
                      <span className="sa-badge sa-badge--info">
                        <Icon name="file" size={20} />
                        8 documents
                      </span>
                    </div>
                  </div>
                </a>
              </div>
              <a href="/catalog/basmati-rice-1121-steam" className="sa-card sa-card--flush sa-card--link" style={{ padding: "0", textDecoration: "none" }}>
                <div className="sa-card__media">
                  <Icon name="package" size={20} />
                </div>
                <div className="sa-card__body">
                  <span className="sa-badge sa-badge--success ic-row">
                    <Icon name="shield" size={20} />
                    Verified · 3 levels
                  </span>
                  <h3 style={{ font: "600 18px/26px var(--font-sans)", margin: "2px 0 0" }}>
                    Himalayan Pink Salt, fine
                  </h3>
                  <span className="sa-muted" style={{ font: "400 14px/20px var(--font-sans)" }}>
                    Khyber Minerals · Peshawar, Pakistan
                  </span>
                  <div className="sa-mono" style={{ font: "600 16px/24px var(--font-mono)", marginTop: "2px" }}>
                    From USD 310 / MT
                  </div>
                  <div style={{ display: "flex", gap: "8px", flexWrap: "wrap", marginTop: "4px" }}>
                    <span className="sa-badge sa-badge--outline sa-mono">
                      MOQ 20 MT
                    </span>
                    <span className="sa-badge sa-badge--outline sa-mono">
                      CIF
                    </span>
                    <span className="sa-badge sa-badge--info">
                      <Icon name="file" size={20} />
                      6 documents
                    </span>
                  </div>
                </div>
              </a>
              <a href="/catalog/basmati-rice-1121-steam" className="sa-card sa-card--flush sa-card--link" style={{ padding: "0", textDecoration: "none" }}>
                <div className="sa-card__media">
                  <Icon name="factory" size={20} />
                </div>
                <div className="sa-card__body">
                  <span className="sa-badge sa-badge--outline ic-row">
                    <Icon name="clock" size={20} />
                    Pending review
                  </span>
                  <h3 style={{ font: "600 18px/26px var(--font-sans)", margin: "2px 0 0" }}>
                    Cotton Denim Fabric 12oz
                  </h3>
                  <span className="sa-muted" style={{ font: "400 14px/20px var(--font-sans)" }}>
                    Faisal Textiles · Faisalabad, Pakistan
                  </span>
                  <div className="sa-mono" style={{ font: "600 16px/24px var(--font-mono)", marginTop: "2px" }}>
                    From USD 4.20 / m
                  </div>
                  <div style={{ display: "flex", gap: "8px", flexWrap: "wrap", marginTop: "4px" }}>
                    <span className="sa-badge sa-badge--outline sa-mono">
                      MOQ 2,000 m
                    </span>
                    <span className="sa-badge sa-badge--outline sa-mono">
                      EXW
                    </span>
                    <span className="sa-badge sa-badge--info">
                      <Icon name="file" size={20} />
                      5 documents
                    </span>
                  </div>
                </div>
              </a>
              <a href="/catalog/basmati-rice-1121-steam" className="sa-card sa-card--flush sa-card--link" style={{ padding: "0", textDecoration: "none" }}>
                <div className="sa-card__media">
                  <Icon name="certificate" size={20} />
                </div>
                <div className="sa-card__body">
                  <span className="sa-badge sa-badge--success ic-row">
                    <Icon name="shield" size={20} />
                    Verified · 4 levels
                  </span>
                  <h3 style={{ font: "600 18px/26px var(--font-sans)", margin: "2px 0 0" }}>
                    Surgical Nitrile Gloves
                  </h3>
                  <span className="sa-muted" style={{ font: "400 14px/20px var(--font-sans)" }}>
                    MedSupply Co · Karachi, Pakistan
                  </span>
                  <div className="sa-mono" style={{ font: "600 16px/24px var(--font-mono)", marginTop: "2px" }}>
                    From USD 18 / box
                  </div>
                  <div style={{ display: "flex", gap: "8px", flexWrap: "wrap", marginTop: "4px" }}>
                    <span className="sa-badge sa-badge--outline sa-mono">
                      MOQ 500 boxes
                    </span>
                    <span className="sa-badge sa-badge--outline sa-mono">
                      FOB
                    </span>
                    <span className="sa-badge sa-badge--info">
                      <Icon name="file" size={20} />
                      9 documents
                    </span>
                  </div>
                </div>
              </a>
            </div>
          </div>
        </section>
        <section style={{ padding: "80px 0", background: "#fff", borderTop: "1px solid var(--grey-100)" }}>
          <div className="wrap">
            <div style={{ maxWidth: "620px", margin: "0 auto 40px", textAlign: "center" }}>
              <h2 style={{ margin: "0 0 10px" }}>
                Top-rated exporters
              </h2>
              <p className="sa-muted" style={{ margin: "0", font: "400 17px/26px var(--font-sans)" }}>
                Companies with the strongest document readiness and reply times.
              </p>
            </div>
            <div className="grid-3">
              <div className="sa-card sa-card--link" style={{ display: "grid", gap: "14px", cursor: "default" }}>
                <div style={{ display: "flex", gap: "12px", alignItems: "center" }}>
                  <span className="sa-avatar sa-avatar--sq sa-avatar--lg">
                    AN
                  </span>
                  <div>
                    <h3 style={{ font: "600 18px/26px var(--font-sans)", margin: "0" }}>
                      Al Noor Foods
                    </h3>
                    <span className="sa-muted ic-row" style={{ font: "400 14px/20px var(--font-sans)" }}>
                      <Icon name="pin" size={20} />
                      Lahore, Pakistan
                    </span>
                  </div>
                </div>
                <div style={{ display: "flex", gap: "8px", flexWrap: "wrap" }}>
                  <span className="sa-badge sa-badge--success ic-row">
                    <Icon name="shield" size={20} />
                    Verified · 4 levels
                  </span>
                  <span className="sa-badge sa-badge--outline">
                    Rice
                  </span>
                  <span className="sa-badge sa-badge--outline">
                    Spices
                  </span>
                  <span className="sa-badge sa-badge--outline">
                    Halal
                  </span>
                </div>
                <div>
                  <div style={{ display: "flex", justifyContent: "space-between", font: "400 14px/20px var(--font-sans)", marginBottom: "6px" }}>
                    <span>
                      Standard documents ready
                    </span>
                    <span className="sa-mono">
                      8 / 8
                    </span>
                  </div>
                  <div className="sa-progress" role="progressbar" aria-valuenow={100} aria-valuemin={0} aria-valuemax={100}>
                    <div className="sa-progress__bar" style={{ width: "100%" }} />
                  </div>
                </div>
                <a className="sa-btn sa-btn--outline" href="/exporters/al-noor-foods">
                  View profile
                  <Icon name="arrow-right" size={20} />
                </a>
              </div>
              <div className="sa-card sa-card--link" style={{ display: "grid", gap: "14px", cursor: "default" }}>
                <div style={{ display: "flex", gap: "12px", alignItems: "center" }}>
                  <span className="sa-avatar sa-avatar--sq sa-avatar--lg">
                    KM
                  </span>
                  <div>
                    <h3 style={{ font: "600 18px/26px var(--font-sans)", margin: "0" }}>
                      Khyber Minerals
                    </h3>
                    <span className="sa-muted ic-row" style={{ font: "400 14px/20px var(--font-sans)" }}>
                      <Icon name="pin" size={20} />
                      Peshawar, Pakistan
                    </span>
                  </div>
                </div>
                <div style={{ display: "flex", gap: "8px", flexWrap: "wrap" }}>
                  <span className="sa-badge sa-badge--success ic-row">
                    <Icon name="shield" size={20} />
                    Verified · 3 levels
                  </span>
                  <span className="sa-badge sa-badge--outline">
                    Salt
                  </span>
                  <span className="sa-badge sa-badge--outline">
                    Minerals
                  </span>
                </div>
                <div>
                  <div style={{ display: "flex", justifyContent: "space-between", font: "400 14px/20px var(--font-sans)", marginBottom: "6px" }}>
                    <span>
                      Standard documents ready
                    </span>
                    <span className="sa-mono">
                      6 / 8
                    </span>
                  </div>
                  <div className="sa-progress" role="progressbar" aria-valuenow={75} aria-valuemin={0} aria-valuemax={100}>
                    <div className="sa-progress__bar" style={{ width: "75%" }} />
                  </div>
                </div>
                <a className="sa-btn sa-btn--outline" href="/exporters/al-noor-foods">
                  View profile
                  <Icon name="arrow-right" size={20} />
                </a>
              </div>
              <div className="sa-card sa-card--link" style={{ display: "grid", gap: "14px", cursor: "default" }}>
                <div style={{ display: "flex", gap: "12px", alignItems: "center" }}>
                  <span className="sa-avatar sa-avatar--sq sa-avatar--lg">
                    FT
                  </span>
                  <div>
                    <h3 style={{ font: "600 18px/26px var(--font-sans)", margin: "0" }}>
                      Faisal Textiles
                    </h3>
                    <span className="sa-muted ic-row" style={{ font: "400 14px/20px var(--font-sans)" }}>
                      <Icon name="pin" size={20} />
                      Faisalabad, Pakistan
                    </span>
                  </div>
                </div>
                <div style={{ display: "flex", gap: "8px", flexWrap: "wrap" }}>
                  <span className="sa-badge sa-badge--success ic-row">
                    <Icon name="shield" size={20} />
                    Verified · 3 levels
                  </span>
                  <span className="sa-badge sa-badge--outline">
                    Cotton
                  </span>
                  <span className="sa-badge sa-badge--outline">
                    Denim
                  </span>
                  <span className="sa-badge sa-badge--outline">
                    Yarn
                  </span>
                </div>
                <div>
                  <div style={{ display: "flex", justifyContent: "space-between", font: "400 14px/20px var(--font-sans)", marginBottom: "6px" }}>
                    <span>
                      Standard documents ready
                    </span>
                    <span className="sa-mono">
                      7 / 9
                    </span>
                  </div>
                  <div className="sa-progress" role="progressbar" aria-valuenow={77} aria-valuemin={0} aria-valuemax={100}>
                    <div className="sa-progress__bar" style={{ width: "77%" }} />
                  </div>
                </div>
                <a className="sa-btn sa-btn--outline" href="/exporters/al-noor-foods">
                  View profile
                  <Icon name="arrow-right" size={20} />
                </a>
              </div>
            </div>
          </div>
        </section>
        <section style={{ padding: "80px 0", background: "var(--primary-50)", borderTop: "1px solid var(--grey-100)" }}>
          <div className="wrap">
            <div style={{ maxWidth: "620px", margin: "0 auto 40px", textAlign: "center" }}>
              <h2 style={{ margin: "0 0 10px" }}>
                Why teams choose SAUDARO
              </h2>
              <p className="sa-muted" style={{ margin: "0", font: "400 17px/26px var(--font-sans)" }}>
                Everything a deal needs, in one thread — not scattered across email and chat.
              </p>
            </div>
            <div className="grid-3">
              <div className="feat-card">
                <div className="step-ic">
                  <Icon name="shield" size={20} />
                </div>
                <h3 style={{ font: "600 17px/24px var(--font-sans)", margin: "0" }}>
                  Verification, not promises
                </h3>
                <p className="sa-muted" style={{ margin: "0", font: "400 14px/22px var(--font-sans)" }}>
                  Every exporter badge is backed by checked registration, export license and certification documents — not a self-reported score.
                </p>
              </div>
              <div className="feat-card">
                <div className="step-ic">
                  <Icon name="file" size={20} />
                </div>
                <h3 style={{ font: "600 17px/24px var(--font-sans)", margin: "0" }}>
                  Documents travel with the deal
                </h3>
                <p className="sa-muted" style={{ margin: "0", font: "400 14px/22px var(--font-sans)" }}>
                  Certificates and sample documents attach to the quotation itself, so nothing gets lost in a separate email thread.
                </p>
              </div>
              <div className="feat-card">
                <div className="step-ic">
                  <Icon name="globe" size={20} />
                </div>
                <h3 style={{ font: "600 17px/24px var(--font-sans)", margin: "0" }}>
                  Every Incoterm® rule supported
                </h3>
                <p className="sa-muted" style={{ margin: "0", font: "400 14px/22px var(--font-sans)" }}>
                  From EXW to DDP — quote, negotiate and track a shipment under whichever of the 11 Incoterms® 2020 rules you use.
                </p>
              </div>
              <div className="feat-card">
                <div className="step-ic">
                  <Icon name="handshake" size={20} />
                </div>
                <h3 style={{ font: "600 17px/24px var(--font-sans)", margin: "0" }}>
                  Negotiate without leaving the deal
                </h3>
                <p className="sa-muted" style={{ margin: "0", font: "400 14px/22px var(--font-sans)" }}>
                  Counter-offers, messages and revisions stay in one thread with full history, visible to both sides.
                </p>
              </div>
              <div className="feat-card">
                <div className="step-ic">
                  <Icon name="truck" size={20} />
                </div>
                <h3 style={{ font: "600 17px/24px var(--font-sans)", margin: "0" }}>
                  Tracking built in
                </h3>
                <p className="sa-muted" style={{ margin: "0", font: "400 14px/22px var(--font-sans)" }}>
                  Follow a confirmed deal from production through customs to delivery, with the same document trail.
                </p>
              </div>
              <div className="feat-card">
                <div className="step-ic">
                  <Icon name="lock" size={20} />
                </div>
                <h3 style={{ font: "600 17px/24px var(--font-sans)", margin: "0" }}>
                  Private by default
                </h3>
                <p className="sa-muted" style={{ margin: "0", font: "400 14px/22px var(--font-sans)" }}>
                  Negotiation threads and documents are only ever visible to the two companies in the deal.
                </p>
              </div>
            </div>
          </div>
        </section>
        <section style={{ padding: "80px 0", background: "var(--grey-50)", borderTop: "1px solid var(--grey-100)" }}>
          <div className="wrap">
            <div style={{ maxWidth: "620px", margin: "0 auto 40px", textAlign: "center" }}>
              <h2 style={{ margin: "0 0 10px" }}>
                Trusted on both sides of the deal
              </h2>
              <p className="sa-muted" style={{ margin: "0", font: "400 17px/26px var(--font-sans)" }}>
                Importers and exporters on what changed after they moved to SAUDARO.
              </p>
            </div>
            <div className="grid-3">
              <div className="sa-card" style={{ display: "grid", gap: "14px" }}>
                <div style={{ display: "flex", gap: "2px", color: "#F2A93B" }}>
                  <Icon name="star" size={20} />
                  <Icon name="star" size={20} />
                  <Icon name="star" size={20} />
                  <Icon name="star" size={20} />
                  <Icon name="star" size={20} />
                </div>
                <p style={{ margin: "0", font: "400 16px/25px var(--font-sans)" }}>
                  &ldquo;We replaced three WhatsApp groups and a shared drive with one RFQ thread. Quotations now arrive with certificates already attached.&rdquo;
                </p>
                <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                  <span className="sa-avatar sa-avatar--sq">
                    GF
                  </span>
                  <div>
                    <div style={{ font: "600 14px/20px var(--font-sans)" }}>
                      Gulf Foods Trading
                    </div>
                    <span className="sa-muted" style={{ font: "400 13px/18px var(--font-sans)" }}>
                      Importer · UAE
                    </span>
                  </div>
                </div>
              </div>
              <div className="sa-card" style={{ display: "grid", gap: "14px" }}>
                <div style={{ display: "flex", gap: "2px", color: "#F2A93B" }}>
                  <Icon name="star" size={20} />
                  <Icon name="star" size={20} />
                  <Icon name="star" size={20} />
                  <Icon name="star" size={20} />
                  <Icon name="star" size={20} />
                </div>
                <p style={{ margin: "0", font: "400 16px/25px var(--font-sans)" }}>
                  &ldquo;Verification moved us up in every buyer search, and quoting with certificates already attached closes deals faster.&rdquo;
                </p>
                <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                  <span className="sa-avatar sa-avatar--sq">
                    AN
                  </span>
                  <div>
                    <div style={{ font: "600 14px/20px var(--font-sans)" }}>
                      Al Noor Foods
                    </div>
                    <span className="sa-muted" style={{ font: "400 13px/18px var(--font-sans)" }}>
                      Exporter · Pakistan
                    </span>
                  </div>
                </div>
              </div>
              <div className="sa-card" style={{ display: "grid", gap: "14px" }}>
                <div style={{ display: "flex", gap: "2px", color: "#F2A93B" }}>
                  <Icon name="star" size={20} />
                  <Icon name="star" size={20} />
                  <Icon name="star" size={20} />
                  <Icon name="star" size={20} />
                  <Icon name="star" size={20} />
                </div>
                <p style={{ margin: "0", font: "400 16px/25px var(--font-sans)" }}>
                  &ldquo;Being able to see an exporter's document-readiness score before quoting saved us from a shipment that would have failed customs.&rdquo;
                </p>
                <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                  <span className="sa-avatar sa-avatar--sq">
                    MK
                  </span>
                  <div>
                    <div style={{ font: "600 14px/20px var(--font-sans)" }}>
                      Marhaba Trading Co.
                    </div>
                    <span className="sa-muted" style={{ font: "400 13px/18px var(--font-sans)" }}>
                      Importer · Saudi Arabia
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
        <section className="sa-ground" style={{ padding: "72px 0" }}>
          <div className="wrap" style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "24px" }}>
            <div>
              <h2 style={{ color: "#fff", margin: "0 0 8px" }}>
                Ready to trade with proof instead of promises?
              </h2>
              <p style={{ color: "var(--ground-muted)", margin: "0", font: "400 16px/24px var(--font-sans)" }}>
                Create a free account and post your first RFQ in minutes — no card required.
              </p>
            </div>
            <div className="btn-row">
              <a className="sa-btn sa-btn--inverse sa-btn--lg" href="/register">
                Create free account
              </a>
              <button className="sa-btn sa-btn--inverse-ghost sa-btn--lg">
                Talk to our team
              </button>
            </div>
          </div>
        </section>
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
