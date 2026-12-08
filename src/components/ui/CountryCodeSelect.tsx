"use client";

import React, { useState, useRef, useEffect } from "react";
import Image from "next/image";
import { Search, ChevronDown, Check } from "lucide-react";
import { cn } from "@/lib/utils";

export interface Country {
    name: string;
    code: string;
    iso: string;
}

const countries: Country[] = [
    { name: "Afghanistan", code: "+93", iso: "af" },
    { name: "Albania", code: "+355", iso: "al" },
    { name: "Algeria", code: "+213", iso: "dz" },
    { name: "Andorra", code: "+376", iso: "ad" },
    { name: "Angola", code: "+244", iso: "ao" },
    { name: "Argentina", code: "+54", iso: "ar" },
    { name: "Armenia", code: "+374", iso: "am" },
    { name: "Australia", code: "+61", iso: "au" },
    { name: "Austria", code: "+43", iso: "at" },
    { name: "Azerbaijan", code: "+994", iso: "az" },
    { name: "Bahamas", code: "+1-242", iso: "bs" },
    { name: "Bahrain", code: "+973", iso: "bh" },
    { name: "Bangladesh", code: "+880", iso: "bd" },
    { name: "Barbados", code: "+1-246", iso: "bb" },
    { name: "Belarus", code: "+375", iso: "by" },
    { name: "Belgium", code: "+32", iso: "be" },
    { name: "Belize", code: "+501", iso: "bz" },
    { name: "Benin", code: "+229", iso: "bj" },
    { name: "Bhutan", code: "+975", iso: "bt" },
    { name: "Bolivia", code: "+591", iso: "bo" },
    { name: "Bosnia and Herzegovina", code: "+387", iso: "ba" },
    { name: "Botswana", code: "+267", iso: "bw" },
    { name: "Brazil", code: "+55", iso: "br" },
    { name: "Brunei", code: "+673", iso: "bn" },
    { name: "Bulgaria", code: "+359", iso: "bg" },
    { name: "Burkina Faso", code: "+226", iso: "bf" },
    { name: "Burundi", code: "+257", iso: "bi" },
    { name: "Cambodia", code: "+855", iso: "kh" },
    { name: "Cameroon", code: "+237", iso: "cm" },
    { name: "Canada", code: "+1", iso: "ca" },
    { name: "Cape Verde", code: "+238", iso: "cv" },
    { name: "Central African Republic", code: "+236", iso: "cf" },
    { name: "Chad", code: "+235", iso: "td" },
    { name: "Chile", code: "+56", iso: "cl" },
    { name: "China", code: "+86", iso: "cn" },
    { name: "Colombia", code: "+57", iso: "co" },
    { name: "Comoros", code: "+269", iso: "km" },
    { name: "Congo", code: "+242", iso: "cg" },
    { name: "Costa Rica", code: "+506", iso: "cr" },
    { name: "Croatia", code: "+385", iso: "hr" },
    { name: "Cuba", code: "+53", iso: "cu" },
    { name: "Cyprus", code: "+357", iso: "cy" },
    { name: "Czech Republic", code: "+420", iso: "cz" },
    { name: "Denmark", code: "+45", iso: "dk" },
    { name: "Djibouti", code: "+253", iso: "dj" },
    { name: "Dominica", code: "+1-767", iso: "dm" },
    { name: "Dominican Republic", code: "+1-809", iso: "do" },
    { name: "Ecuador", code: "+593", iso: "ec" },
    { name: "Egypt", code: "+20", iso: "eg" },
    { name: "El Salvador", code: "+503", iso: "sv" },
    { name: "Equatorial Guinea", code: "+240", iso: "gq" },
    { name: "Eritrea", code: "+291", iso: "er" },
    { name: "Estonia", code: "+372", iso: "ee" },
    { name: "Ethiopia", code: "+251", iso: "et" },
    { name: "Fiji", code: "+679", iso: "fj" },
    { name: "Finland", code: "+358", iso: "fi" },
    { name: "France", code: "+33", iso: "fr" },
    { name: "Gabon", code: "+241", iso: "ga" },
    { name: "Gambia", code: "+220", iso: "gm" },
    { name: "Georgia", code: "+995", iso: "ge" },
    { name: "Germany", code: "+49", iso: "de" },
    { name: "Ghana", code: "+233", iso: "gh" },
    { name: "Greece", code: "+30", iso: "gr" },
    { name: "Grenada", code: "+1-473", iso: "gd" },
    { name: "Guatemala", code: "+502", iso: "gt" },
    { name: "Guinea", code: "+224", iso: "gn" },
    { name: "Guinea-Bissau", code: "+245", iso: "gw" },
    { name: "Guyana", code: "+592", iso: "gy" },
    { name: "Haiti", code: "+509", iso: "ht" },
    { name: "Honduras", code: "+504", iso: "hn" },
    { name: "Hungary", code: "+36", iso: "hu" },
    { name: "Iceland", code: "+354", iso: "is" },
    { name: "India", code: "+91", iso: "in" },
    { name: "Indonesia", code: "+62", iso: "id" },
    { name: "Iran", code: "+98", iso: "ir" },
    { name: "Iraq", code: "+964", iso: "iq" },
    { name: "Ireland", code: "+353", iso: "ie" },
    { name: "Israel", code: "+972", iso: "il" },
    { name: "Italy", code: "+39", iso: "it" },
    { name: "Ivory Coast", code: "+225", iso: "ci" },
    { name: "Jamaica", code: "+1-876", iso: "jm" },
    { name: "Japan", code: "+81", iso: "jp" },
    { name: "Jordan", code: "+962", iso: "jo" },
    { name: "Kazakhstan", code: "+7", iso: "kz" },
    { name: "Kenya", code: "+254", iso: "ke" },
    { name: "Kiribati", code: "+686", iso: "ki" },
    { name: "Kuwait", code: "+965", iso: "kw" },
    { name: "Kyrgyzstan", code: "+996", iso: "kg" },
    { name: "Laos", code: "+856", iso: "la" },
    { name: "Latvia", code: "+371", iso: "lv" },
    { name: "Lebanon", code: "+961", iso: "lb" },
    { name: "Lesotho", code: "+266", iso: "ls" },
    { name: "Liberia", code: "+231", iso: "lr" },
    { name: "Libya", code: "+218", iso: "ly" },
    { name: "Liechtenstein", code: "+423", iso: "li" },
    { name: "Lithuania", code: "+370", iso: "lt" },
    { name: "Luxembourg", code: "+352", iso: "lu" },
    { name: "Macedonia", code: "+389", iso: "mk" },
    { name: "Madagascar", code: "+261", iso: "mg" },
    { name: "Malawi", code: "+265", iso: "mw" },
    { name: "Malaysia", code: "+60", iso: "my" },
    { name: "Maldives", code: "+960", iso: "mv" },
    { name: "Mali", code: "+223", iso: "ml" },
    { name: "Malta", code: "+356", iso: "mt" },
    { name: "Marshall Islands", code: "+692", iso: "mh" },
    { name: "Mauritania", code: "+222", iso: "mr" },
    { name: "Mauritius", code: "+230", iso: "mu" },
    { name: "Mexico", code: "+52", iso: "mx" },
    { name: "Micronesia", code: "+691", iso: "fm" },
    { name: "Moldova", code: "+373", iso: "md" },
    { name: "Monaco", code: "+377", iso: "mc" },
    { name: "Mongolia", code: "+976", iso: "mn" },
    { name: "Montenegro", code: "+382", iso: "me" },
    { name: "Morocco", code: "+212", iso: "ma" },
    { name: "Mozambique", code: "+258", iso: "mz" },
    { name: "Myanmar", code: "+95", iso: "mm" },
    { name: "Namibia", code: "+264", iso: "na" },
    { name: "Nauru", code: "+674", iso: "nr" },
    { name: "Nepal", code: "+977", iso: "np" },
    { name: "Netherlands", code: "+31", iso: "nl" },
    { name: "New Zealand", code: "+64", iso: "nz" },
    { name: "Nicaragua", code: "+505", iso: "ni" },
    { name: "Niger", code: "+227", iso: "ne" },
    { name: "Nigeria", code: "+234", iso: "ng" },
    { name: "North Korea", code: "+850", iso: "kp" },
    { name: "Norway", code: "+47", iso: "no" },
    { name: "Oman", code: "+968", iso: "om" },
    { name: "Pakistan", code: "+92", iso: "pk" },
    { name: "Palau", code: "+680", iso: "pw" },
    { name: "Panama", code: "+507", iso: "pa" },
    { name: "Papua New Guinea", code: "+675", iso: "pg" },
    { name: "Paraguay", code: "+595", iso: "py" },
    { name: "Peru", code: "+51", iso: "pe" },
    { name: "Philippines", code: "+63", iso: "ph" },
    { name: "Poland", code: "+48", iso: "pl" },
    { name: "Portugal", code: "+351", iso: "pt" },
    { name: "Qatar", code: "+974", iso: "qa" },
    { name: "Romania", code: "+40", iso: "ro" },
    { name: "Russia", code: "+7", iso: "ru" },
    { name: "Rwanda", code: "+250", iso: "rw" },
    { name: "Saint Kitts and Nevis", code: "+1-869", iso: "kn" },
    { name: "Saint Lucia", code: "+1-758", iso: "lc" },
    { name: "Saint Vincent and the Grenadines", code: "+1-784", iso: "vc" },
    { name: "Samoa", code: "+685", iso: "ws" },
    { name: "San Marino", code: "+378", iso: "sm" },
    { name: "Sao Tome and Principe", code: "+239", iso: "st" },
    { name: "Saudi Arabia", code: "+966", iso: "sa" },
    { name: "Senegal", code: "+221", iso: "sn" },
    { name: "Serbia", code: "+381", iso: "rs" },
    { name: "Seychelles", code: "+248", iso: "sc" },
    { name: "Sierra Leone", code: "+232", iso: "sl" },
    { name: "Singapore", code: "+65", iso: "sg" },
    { name: "Slovakia", code: "+421", iso: "sk" },
    { name: "Slovenia", code: "+386", iso: "si" },
    { name: "Solomon Islands", code: "+677", iso: "sb" },
    { name: "Somalia", code: "+252", iso: "so" },
    { name: "South Africa", code: "+27", iso: "za" },
    { name: "South Korea", code: "+82", iso: "kr" },
    { name: "South Sudan", code: "+211", iso: "ss" },
    { name: "Spain", code: "+34", iso: "es" },
    { name: "Sri Lanka", code: "+94", iso: "lk" },
    { name: "Sudan", code: "+249", iso: "sd" },
    { name: "Suriname", code: "+597", iso: "sr" },
    { name: "Swaziland", code: "+268", iso: "sz" },
    { name: "Sweden", code: "+46", iso: "se" },
    { name: "Switzerland", code: "+41", iso: "ch" },
    { name: "Syria", code: "+963", iso: "sy" },
    { name: "Taiwan", code: "+886", iso: "tw" },
    { name: "Tajikistan", code: "+992", iso: "tj" },
    { name: "Tanzania", code: "+255", iso: "tz" },
    { name: "Thailand", code: "+66", iso: "th" },
    { name: "Timor-Leste", code: "+670", iso: "tl" },
    { name: "Togo", code: "+228", iso: "tg" },
    { name: "Tonga", code: "+676", iso: "to" },
    { name: "Trinidad and Tobago", code: "+1-868", iso: "tt" },
    { name: "Tunisia", code: "+216", iso: "tn" },
    { name: "Turkey", code: "+90", iso: "tr" },
    { name: "Turkmenistan", code: "+993", iso: "tm" },
    { name: "Tuvalu", code: "+688", iso: "tv" },
    { name: "Uganda", code: "+256", iso: "ug" },
    { name: "Ukraine", code: "+380", iso: "ua" },
    { name: "United Arab Emirates", code: "+971", iso: "ae" },
    { name: "United Kingdom", code: "+44", iso: "gb" },
    { name: "United States", code: "+1", iso: "us" },
    { name: "Uruguay", code: "+598", iso: "uy" },
    { name: "Uzbekistan", code: "+998", iso: "uz" },
    { name: "Vanuatu", code: "+678", iso: "vu" },
    { name: "Vatican City", code: "+379", iso: "va" },
    { name: "Venezuela", code: "+58", iso: "ve" },
    { name: "Vietnam", code: "+84", iso: "vn" },
    { name: "Yemen", code: "+967", iso: "ye" },
    { name: "Zambia", code: "+260", iso: "zm" },
    { name: "Zimbabwe", code: "+263", iso: "zw" },
];

interface CountryCodeSelectProps {
    name: string;
    defaultValue?: string;
    onValueChange?: (value: string) => void;
    className?: string;
}

const CountryCodeSelect: React.FC<CountryCodeSelectProps> = ({
    name,
    defaultValue = "+91",
    onValueChange,
    className,
}) => {
    const [isOpen, setIsOpen] = useState(false);
    const [searchQuery, setSearchQuery] = useState("");
    const [selectedCountry, setSelectedCountry] = useState<Country>(
        countries.find((c) => c.code === defaultValue) || countries.find((c) => c.code === "+91")!
    );
    const [openUpwards, setOpenUpwards] = useState(false);
    const dropdownRef = useRef<HTMLDivElement>(null);
    const triggerRef = useRef<HTMLDivElement>(null);

    const filteredCountries = countries.filter(
        (country) =>
            country.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
            country.code.includes(searchQuery)
    );

    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
                setIsOpen(false);
            }
        };
        document.addEventListener("mousedown", handleClickOutside);
        return () => document.removeEventListener("mousedown", handleClickOutside);
    }, []);

    useEffect(() => {
        if (isOpen && triggerRef.current) {
            const rect = triggerRef.current.getBoundingClientRect();
            const spaceBelow = window.innerHeight - rect.bottom;
            // If less than 260px space below, open upwards
            setOpenUpwards(spaceBelow < 260);
        }
    }, [isOpen]);

    const handleSelect = (country: Country) => {
        setSelectedCountry(country);
        setIsOpen(false);
        setSearchQuery("");
        if (onValueChange) {
            onValueChange(country.code);
        }
    };

    return (
        <div className={cn("relative", className)} ref={dropdownRef}>
            {/* Hidden input for form submission */}
            <input type="hidden" name={name} value={selectedCountry.code} />

            {/* Trigger Button */}
            <div
                ref={triggerRef}
                onClick={() => setIsOpen(!isOpen)}
                className="flex items-center justify-between bg-foreground/5 border border-foreground/10 px-4 py-4 rounded-2xl hover:bg-foreground/10 hover:border-primary/50 transition-all cursor-pointer text-foreground w-full sm:w-[130px] md:w-[160px]"
            >
                <div className="flex items-center gap-3 overflow-hidden">
                    <Image
                        src={`https://flagcdn.com/w40/${selectedCountry.iso}.png`}
                        alt={selectedCountry.name}
                        width={24}
                        height={16}
                        unoptimized
                        className="w-6 h-4 object-cover rounded-[2px] shadow-sm flex-shrink-0"
                    />
                    <span className="text-sm font-bold truncate">{selectedCountry.code}</span>
                </div>
                <ChevronDown
                    size={16}
                    className={cn("text-muted-foreground transition-transform duration-300 flex-shrink-0", isOpen && "rotate-180")}
                />
            </div>

            {/* Dropdown Menu */}
            {isOpen && (
                <div className={cn(
                    "absolute left-0 w-[240px] sm:w-[280px] bg-[var(--glass-bg)] backdrop-blur-2xl border border-[var(--glass-border)] rounded-2xl shadow-2xl z-[100] animate-in fade-in zoom-in-95 duration-200 overflow-hidden",
                    openUpwards ? "bottom-full mb-2 slide-in-from-bottom-2" : "top-full mt-2 slide-in-from-top-2"
                )}>
                    <div className="p-3 border-b border-foreground/5 bg-foreground/5">
                        <div className="relative">
                            <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
                            <input
                                type="text"
                                placeholder="Search country..."
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                className="w-full bg-background/40 border border-[var(--glass-border)] pl-9 pr-4 py-2 rounded-xl text-xs focus:outline-none focus:border-primary/50 text-foreground placeholder:text-muted-foreground"
                                autoFocus
                                onClick={(e) => e.stopPropagation()}
                            />
                        </div>
                    </div>

                    <div className="max-h-[212px] overflow-y-auto custom-scrollbar pb-2">
                        {filteredCountries.length > 0 ? (
                            filteredCountries.map((country) => (
                                <div
                                    key={`${country.name}-${country.code}`}
                                    onClick={() => handleSelect(country)}
                                    className={cn(
                                        "flex items-center justify-between px-4 py-3 hover:bg-foreground/5 cursor-pointer transition-colors border-b border-foreground/[0.02] last:border-0",
                                        selectedCountry.iso === country.iso && selectedCountry.code === country.code && "bg-primary/20"
                                    )}
                                >
                                    <div className="flex items-center gap-3">
                                        <Image
                                            src={`https://flagcdn.com/w40/${country.iso}.png`}
                                            alt={country.name}
                                            width={32}
                                            height={20}
                                            unoptimized
                                            className="w-8 h-5 object-cover rounded-[2px] shadow-sm flex-shrink-0"
                                        />
                                        <div className="flex flex-col">
                                            <span className="text-sm text-foreground font-medium">{country.name}</span>
                                            <span className="text-[10px] text-muted-foreground uppercase tracking-wider font-bold">{country.code}</span>
                                        </div>
                                    </div>
                                    {selectedCountry.iso === country.iso && selectedCountry.code === country.code && (
                                        <Check size={14} className="text-primary" />
                                    )}
                                </div>
                            ))
                        ) : (
                            <div className="p-4 text-center text-xs text-muted-foreground italic">
                                No countries found
                            </div>
                        )}
                    </div>
                </div>
            )}

            <style jsx global>{`
        .custom-scrollbar::-webkit-scrollbar {
          width: 5px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: rgba(var(--foreground), 0.02);
          border-radius: 10px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: rgba(var(--foreground), 0.1);
          border-radius: 10px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover {
          background: rgba(var(--foreground), 0.2);
        }
      `}</style>
        </div>
    );
};

export default CountryCodeSelect;
