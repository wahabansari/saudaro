'use client';

import { useState, type FormEvent } from 'react';
import { Icon } from '@/icons';
import { InputWithIcon } from '@/components/auth/InputWithIcon';
import { BrandLogo } from '@/components/ui/BrandLogo';
import './negotiation.css';

// Generated from the design canvas page "Negotiation" by convert-artifact-v2. Do not hand-edit; re-run the generator.
export default function Negotiation() {
  const [error, setError] = useState<string | null>(null);

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("Sending messages is not connected yet.");
  }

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
              <button type="button" className="sa-nav__link ic-row" aria-current="page" aria-haspopup="true">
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
      <main id="main">
        <div className="sa-ground" style={{ padding: "24px 0", position: "relative", overflow: "hidden" }}>
          <div className="hero-anim">
            <span />
            <span />
            <span />
          </div>
          <div className="wrap" style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "20px", flexWrap: "wrap", position: "relative", zIndex: "1" }}>
            <div style={{ display: "grid", gap: "10px" }}>
              <span className="sa-mono" style={{ font: "400 12px/16px var(--font-mono)", color: "var(--ground-muted)" }}>
                QT-2026-0412 &middot; RFQ-2026-00418
              </span>
              <h1 style={{ color: "#fff", fontSize: "28px", margin: "0" }}>
                Basmati Rice 1121 Steam &middot; 300 MT
              </h1>
              <div style={{ display: "flex", gap: "8px", flexWrap: "wrap", alignItems: "center" }}>
                <span className="sa-badge sa-badge--warning ic-row">
                  <Icon name="clock" size={20} />
                  Under negotiation &middot; round 2
                </span>
                <span className="sa-badge sa-badge--outline sa-mono" style={{ background: "rgba(255,255,255,.1)", color: "#fff", borderColor: "rgba(255,255,255,.3)" }}>
                  FOB &middot; Karachi
                </span>
                <span style={{ width: "1px", height: "16px", background: "rgba(255,255,255,.25)" }} />
                <span className="ic-row" style={{ gap: "8px", color: "#fff", font: "500 14px/20px var(--font-sans)" }}>
                  <span className="sa-avatar sa-avatar--sq" style={{ width: "24px", height: "24px", fontSize: "10px" }}>
                    GF
                  </span>
                  Gulf Foods Trading
                </span>
                <span className="sa-badge sa-badge--warning ic-row">
                  <Icon name="clock" size={20} />
                  Response due in 18 hrs
                </span>
              </div>
            </div>
            <div style={{ display: "flex", gap: "10px" }}>
              <button className="sa-btn sa-btn--inverse-outline">
                <Icon name="download" size={20} />
                Export thread
              </button>
              <button className="sa-btn sa-btn--inverse">
                <Icon name="send" size={20} />
                View deal
              </button>
            </div>
          </div>
        </div>
        <nav aria-label="Breadcrumb" className="wrap" style={{ paddingTop: "24px" }}>
          <ol className="sa-crumb">
            <li>
              <a href="/negotiation">
                Negotiations
              </a>
            </li>
            <li aria-current="page">
              QT-2026-0412
            </li>
          </ol>
        </nav>
        <div className="wrap" style={{ display: "grid", gridTemplateColumns: "1fr 300px", gap: "24px", padding: "20px 0 80px" }}>
          <div>
            <section className="sa-mp" aria-label="Negotiation for QT-2026-0412" style={{ boxShadow: "none", border: "1px solid var(--grey-200)" }}>
              <div style={{ display: "flex", gap: "10px", flexWrap: "wrap", alignItems: "center", paddingBottom: "16px", borderBottom: "1px solid var(--grey-200)" }}>
                <button className="sa-btn sa-btn--sm" style={{ boxShadow: "0 0 0 4px var(--action-soft)" }}>
                  <Icon name="handshake" size={20} />
                  New offer
                </button>
                <button className="sa-btn sa-btn--outline sa-btn--sm">
                  <Icon name="receipt" size={20} />
                  Generate quote
                </button>
                <button className="sa-btn sa-btn--outline sa-btn--sm">
                  <Icon name="upload" size={20} />
                  Share document
                </button>
                <span className="sa-muted" style={{ marginLeft: "auto", font: "400 13px/18px var(--font-sans)" }}>
                  Everything you send here is encrypted and logged for the deal record.
                </span>
              </div>
              <div className="sa-thread">
                <span className="sa-thread__day">
                  13 Nov 2026
                </span>
                <div className="sa-msg">
                  <span className="sa-msg__meta" style={{ fontWeight: "500", color: "var(--grey-700)" }}>
                    Gulf Foods Trading
                  </span>
                  <div className="sa-msg__bubble">
                    Thanks for the quotation &mdash; can you do USD 1,190 / MT for 300 MT if we take FOB Karachi instead of CIF?
                  </div>
                  <div className="sa-msg__meta">
                    10:42
                  </div>
                </div>
                <div className="sa-msg sa-msg--me">
                  <span className="sa-msg__meta" style={{ fontWeight: "500", color: "var(--grey-700)" }}>
                    You
                  </span>
                  <div className="sa-msg__bubble">
                    FOB works on our side. Let me revise the offer for you.
                  </div>
                  <div className="sa-msg__meta">
                    10:58
                  </div>
                </div>
                <span className="sa-thread__day">
                  14 Nov 2026
                </span>
                <div className="sa-msg sa-msg--me" style={{ maxWidth: "88%" }}>
                  <div className="sa-offer" style={{ border: "1.5px solid var(--primary-500)", boxShadow: "var(--shadow-xs)" }}>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                      <span className="sa-badge" style={{ background: "var(--primary-900)", color: "#fff", borderColor: "var(--primary-900)" }}>
                        <Icon name="send" size={20} />
                        Revised offer &middot; Round 2
                      </span>
                      <span className="sa-mono" style={{ font: "400 12px/16px var(--font-mono)", color: "var(--grey-500)" }}>
                        11:05
                      </span>
                    </div>
                    <div className="sa-divider" style={{ margin: "2px 0" }} />
                    <div className="sa-offer__row">
                      <span>
                        Price per MT
                      </span>
                      <b>
                        <s>
                          USD 1,240.00
                        </s>
                        USD 1,205.00
                      </b>
                    </div>
                    <div className="sa-offer__row">
                      <span>
                        Quantity
                      </span>
                      <b>
                        <s>
                          250 MT
                        </s>
                        300 MT
                      </b>
                    </div>
                    <div className="sa-offer__row">
                      <span>
                        Incoterm
                      </span>
                      <b>
                        <s>
                          CIF Jebel Ali
                        </s>
                        FOB Karachi
                      </b>
                    </div>
                    <div className="sa-offer__row">
                      <span>
                        Payment terms
                      </span>
                      <b>
                        30% advance, 70% on BL
                      </b>
                    </div>
                    <div style={{ borderTop: "1px dashed var(--grey-200)", marginTop: "2px", paddingTop: "10px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                      <span className="ic-row sa-muted" style={{ font: "400 13px/18px var(--font-sans)" }}>
                        <Icon name="file" size={20} />
                        4 certificates attached
                      </span>
                      <span className="sa-mono" style={{ font: "700 17px/24px var(--font-mono)", color: "var(--primary-900)" }}>
                        Total USD 361,500
                      </span>
                    </div>
                    <div className="btn-row" style={{ marginTop: "2px" }}>
                      <button className="sa-btn sa-btn--sm">
                        <Icon name="ok" size={20} />
                        Accept offer
                      </button>
                      <button className="sa-btn sa-btn--secondary sa-btn--sm">
                        <Icon name="edit" size={20} />
                        Counter
                      </button>
                      <button className="sa-btn sa-btn--text sa-btn--sm">
                        Decline
                      </button>
                    </div>
                  </div>
                  <div className="sa-msg__meta">
                    You &middot; 11:05
                  </div>
                </div>
                <div className="sa-msg sa-msg--me">
                  <span className="sa-msg__meta" style={{ fontWeight: "500", color: "var(--grey-700)" }}>
                    You
                  </span>
                  <div className="sa-msg__bubble">
                    Revised offer attached above &mdash; all four certificates are already on the product listing.
                  </div>
                  <div className="sa-msg__meta">
                    11:06
                  </div>
                </div>
                <span className="sa-event">
                  <Icon name="ok" size={20} />
                  Revision 2 submitted and awaiting response
                </span>
              </div>
              <form className="sa-composer" onSubmit={onSubmit} noValidate>
                {error && <p role="alert" className="sa-error">{error}</p>}
                <label className="sa-label" htmlFor="msg-x" style={{ position: "absolute", width: "1px", height: "1px", overflow: "hidden", clip: "rect(0 0 0 0)" }}>
                  Message
                </label>
                <textarea id="msg-x" className="sa-textarea" rows={1} placeholder="Write a message to Gulf Foods Trading&hellip;" />
                <div className="sa-mp__row">
                  <button type="button" className="sa-iconbtn" aria-label="Attach a document">
                    <Icon name="upload" size={20} />
                  </button>
                  <button className="sa-btn">
                    Send
                    <Icon name="send" size={20} />
                  </button>
                </div>
              </form>
            </section>
          </div>
          <div style={{ display: "grid", gap: "16px", alignSelf: "start", position: "sticky", top: "24px" }}>
            <div className="sa-card" style={{ display: "grid", gap: "12px", padding: "16px" }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <strong style={{ font: "600 14px/20px var(--font-sans)" }}>
                  Deal snapshot
                </strong>
                <span className="sa-badge sa-badge--warning ic-row">
                  <Icon name="handshake" size={20} />
                  Round 2
                </span>
              </div>
              <div style={{ display: "flex", gap: "10px", alignItems: "center" }}>
                <div style={{ width: "40px", height: "40px", borderRadius: "9px", background: "var(--grey-100)", display: "flex", alignItems: "center", justifyContent: "center", color: "var(--grey-400)", flex: "none" }}>
                  <Icon name="package" size={20} />
                </div>
                <div>
                  <div style={{ font: "600 13px/18px var(--font-sans)" }}>
                    Basmati Rice 1121 Steam
                  </div>
                  <span className="sa-muted" style={{ font: "400 12px/16px var(--font-sans)" }}>
                    RFQ-2026-00418
                  </span>
                </div>
              </div>
              <table className="sa-table">
                <tbody>
                  <tr>
                    <td>
                      Quantity
                    </td>
                    <td className="num sa-mono">
                      300 MT
                    </td>
                  </tr>
                  <tr>
                    <td>
                      Incoterm
                    </td>
                    <td className="num sa-mono">
                      FOB Karachi
                    </td>
                  </tr>
                  <tr>
                    <td>
                      Latest offer
                    </td>
                    <td className="num sa-mono" style={{ color: "var(--primary-900)", fontWeight: "700" }}>
                      USD 1,205 / MT
                    </td>
                  </tr>
                  <tr>
                    <td>
                      Total value
                    </td>
                    <td className="num sa-mono" style={{ fontWeight: "700" }}>
                      USD 361,500
                    </td>
                  </tr>
                </tbody>
              </table>
              <div style={{ display: "flex", alignItems: "center", gap: "10px", paddingTop: "2px" }}>
                <span className="sa-avatar sa-avatar--sq" style={{ width: "32px", height: "32px", fontSize: "12px" }}>
                  AN
                </span>
                <div>
                  <div style={{ font: "600 13px/18px var(--font-sans)" }}>
                    Al Noor Foods
                  </div>
                  <span className="sa-badge sa-badge--success ic-row">
                    <Icon name="shield" size={20} />
                    Verified · 4 levels
                  </span>
                </div>
              </div>
              <div className="btn-row" style={{ display: "grid", gridTemplateColumns: "1fr 1fr" }}>
                <a className="sa-btn sa-btn--outline sa-btn--sm" href="/account">
                  <Icon name="building" size={20} />
                  Profile
                </a>
                <button className="sa-btn sa-btn--outline sa-btn--sm">
                  <Icon name="msg" size={20} />
                  Message
                </button>
              </div>
            </div>
            <div className="sa-card" style={{ padding: "4px 0" }}>
              <div>
                <button type="button" className="sa-acc__btn" style={{ background: "transparent", padding: "14px 16px" }} aria-expanded="true">
                  <span className="ic-row" style={{ gap: "8px" }}>
                    <Icon name="file" size={20} />
                    Documents
                    <span className="sa-badge sa-badge--pill" style={{ marginLeft: "4px" }}>
                      3
                    </span>
                  </span>
                  <span className="acc-chev" style={{ display: "flex", transition: "transform var(--dur-in) var(--ease-pop)", transform: "rotate(180deg)" }}>
                    <Icon name="chevron-down-duo" size={20} />
                  </span>
                </button>
                <div style={{ padding: "0 16px 14px", display: "block" }}>
                  <div style={{ display: "grid", gap: "8px" }}>
                    <a className="sa-doc" href="#" style={{ minHeight: "52px", padding: "8px 12px" }}>
                      <span className="sa-doc__icon">
                        <Icon name="file" size={20} />
                      </span>
                      <span className="sa-doc__meta">
                        <span className="sa-doc__name" style={{ display: "block", fontSize: "13px" }}>
                          Phytosanitary-2026.pdf
                        </span>
                        <span className="sa-doc__sub" style={{ display: "block" }}>
                          880 KB
                        </span>
                      </span>
                      <span className="sa-badge sa-badge--success ic-row">
                        <Icon name="ok" size={20} />
                        Valid
                      </span>
                    </a>
                    <a className="sa-doc" href="#" style={{ minHeight: "52px", padding: "8px 12px" }}>
                      <span className="sa-doc__icon">
                        <Icon name="file" size={20} />
                      </span>
                      <span className="sa-doc__meta">
                        <span className="sa-doc__name" style={{ display: "block", fontSize: "13px" }}>
                          Revised-quotation-r2.pdf
                        </span>
                        <span className="sa-doc__sub" style={{ display: "block" }}>
                          210 KB
                        </span>
                      </span>
                      <Icon name="download" size={20} />
                    </a>
                    <a className="sa-doc" href="#" style={{ minHeight: "52px", padding: "8px 12px" }}>
                      <span className="sa-doc__icon">
                        <Icon name="file" size={20} />
                      </span>
                      <span className="sa-doc__meta">
                        <span className="sa-doc__name" style={{ display: "block", fontSize: "13px" }}>
                          ISO-22000-certificate.pdf
                        </span>
                        <span className="sa-doc__sub" style={{ display: "block" }}>
                          1.2 MB
                        </span>
                      </span>
                      <span className="sa-badge sa-badge--success ic-row">
                        <Icon name="ok" size={20} />
                        Valid
                      </span>
                    </a>
                  </div>
                </div>
              </div>
              <div className="sa-divider" style={{ margin: "0" }} />
              <div>
                <button type="button" className="sa-acc__btn" style={{ background: "transparent", padding: "14px 16px" }} aria-expanded="false">
                  <span className="ic-row" style={{ gap: "8px" }}>
                    <Icon name="clock" size={20} />
                    Status
                  </span>
                  <span className="acc-chev" style={{ display: "flex", transition: "transform var(--dur-in) var(--ease-pop)" }}>
                    <Icon name="chevron-down-duo" size={20} />
                  </span>
                </button>
                <div style={{ padding: "0 16px 14px", display: "none" }}>
                  <ol className="sa-timeline">
                    <li className="sa-tl sa-tl--done">
                      <span className="sa-tl__dot">
                        <Icon name="check" size={20} />
                      </span>
                      <div>
                        <div className="sa-tl__title">
                          RFQ posted
                        </div>
                        <div className="sa-tl__meta">
                          10 Nov 2026
                        </div>
                      </div>
                    </li>
                    <li className="sa-tl sa-tl--done">
                      <span className="sa-tl__dot">
                        <Icon name="check" size={20} />
                      </span>
                      <div>
                        <div className="sa-tl__title">
                          Initial quotation received
                        </div>
                        <div className="sa-tl__meta">
                          12 Nov 2026
                        </div>
                      </div>
                    </li>
                    <li className="sa-tl sa-tl--now">
                      <span className="sa-tl__dot">
                        <Icon name="clock" size={20} />
                      </span>
                      <div>
                        <div className="sa-tl__title">
                          Negotiating &middot; round 2
                        </div>
                        <div className="sa-tl__meta">
                          Awaiting Gulf Foods&rsquo; response
                        </div>
                      </div>
                    </li>
                    <li className="sa-tl">
                      <span className="sa-tl__dot">
                        <Icon name="shield" size={20} />
                      </span>
                      <div>
                        <div className="sa-tl__title">
                          Confirm &amp; generate contract
                        </div>
                        <div className="sa-tl__meta">
                          Pending
                        </div>
                      </div>
                    </li>
                  </ol>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div id="dlg-offer" className="sa-scrim" style={{ position: "fixed", inset: "0", zIndex: "200", display: "none" }}>
          <div className="sa-dialog">
            <h2>
              Send a new offer
            </h2>
            <p>
              This goes to Gulf Foods Trading in the thread as a formal, trackable offer.
            </p>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "12px" }}>
              <div>
                <label className="sa-label">
                  Price per MT (USD)
                </label>
                <InputWithIcon value="1,205.00" icon="user" />
              </div>
              <div>
                <label className="sa-label">
                  Quantity (MT)
                </label>
                <InputWithIcon value="300" icon="user" />
              </div>
            </div>
            <div>
              <label className="sa-label">
                Incoterm
              </label>
              <select className="sa-select">
                <option>
                  FOB Karachi
                </option>
                <option>
                  CIF Jebel Ali
                </option>
                <option>
                  EXW Lahore
                </option>
              </select>
            </div>
            <div>
              <label className="sa-label">
                Payment terms
              </label>
              <textarea className="sa-textarea" rows={2}>
                30% advance, 70% against copy of bill of lading.
              </textarea>
            </div>
            <div className="sa-dialog__actions">
              <button className="sa-btn sa-btn--secondary">
                Cancel
              </button>
              <button className="sa-btn">
                <Icon name="send" size={20} />
                Send offer
              </button>
            </div>
          </div>
        </div>
        <div id="dlg-quote" className="sa-scrim" style={{ position: "fixed", inset: "0", zIndex: "200", display: "none" }}>
          <div className="sa-dialog">
            <h2>
              Generate quote
            </h2>
            <p>
              A formal PDF quotation built from the latest accepted terms, ready to send or download.
            </p>
            <table className="sa-table">
              <tbody>
                <tr>
                  <td>
                    Product
                  </td>
                  <td className="num">
                    Basmati Rice 1121 Steam
                  </td>
                </tr>
                <tr>
                  <td>
                    Price per MT
                  </td>
                  <td className="num sa-mono">
                    USD 1,205.00
                  </td>
                </tr>
                <tr>
                  <td>
                    Quantity
                  </td>
                  <td className="num sa-mono">
                    300 MT
                  </td>
                </tr>
                <tr>
                  <td>
                    Incoterm
                  </td>
                  <td className="num">
                    FOB Karachi
                  </td>
                </tr>
                <tr>
                  <td>
                    Total
                  </td>
                  <td className="num sa-mono" style={{ fontWeight: "700" }}>
                    USD 361,500
                  </td>
                </tr>
              </tbody>
            </table>
            <div className="sa-dialog__actions">
              <button className="sa-btn sa-btn--secondary">
                Cancel
              </button>
              <button className="sa-btn sa-btn--outline">
                <Icon name="download" size={20} />
                Download PDF
              </button>
              <button className="sa-btn">
                <Icon name="send" size={20} />
                Send to buyer
              </button>
            </div>
          </div>
        </div>
        <div id="dlg-accept" className="sa-scrim" style={{ position: "fixed", inset: "0", zIndex: "200", display: "none" }}>
          <div className="sa-dialog" style={{ width: "min(420px,100%)" }}>
            <h2>
              Accept this offer?
            </h2>
            <p>
              USD 1,205.00 / MT &middot; 300 MT &middot; FOB Karachi &middot; Total USD 361,500. This locks the terms and moves the deal to contract generation.
            </p>
            <div className="sa-dialog__actions">
              <button className="sa-btn sa-btn--secondary">
                Cancel
              </button>
              <button className="sa-btn">
                <Icon name="ok" size={20} />
                Confirm acceptance
              </button>
            </div>
          </div>
        </div>
        <div id="dlg-decline" className="sa-scrim" style={{ position: "fixed", inset: "0", zIndex: "200", display: "none" }}>
          <div className="sa-dialog" style={{ width: "min(420px,100%)" }}>
            <h2>
              Decline this offer?
            </h2>
            <p>
              Gulf Foods Trading will be notified. You can still send a new offer afterwards.
            </p>
            <div>
              <label className="sa-label">
                Reason (optional)
              </label>
              <textarea className="sa-textarea" rows={2} placeholder="Let them know why, if you&rsquo;d like&hellip;" />
            </div>
            <div className="sa-dialog__actions">
              <button className="sa-btn sa-btn--secondary">
                Cancel
              </button>
              <button className="sa-btn sa-btn--danger">
                Decline offer
              </button>
            </div>
          </div>
        </div>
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
