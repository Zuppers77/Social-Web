'use client';

import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import BrandLogo from '@/components/shared/BrandLogo';
import { useRouter } from 'next/navigation';
import { Search, LogOut, User, X, Menu, ArrowLeft } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { useAppSelector, useAppDispatch } from '@/store/hooks';
import { logout } from '@/store/slices/authSlice';
import { useDebounce } from '@/hooks/useDebounce';
import { cn } from '@/lib/utils';
import { getInitial } from '@/lib/getInitial';
import { useSearchUsers } from '@/features/user/hooks/useSearchUsers';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';

export default function Header() {
  const user = useAppSelector((state) => state.auth.user);
  const dispatch = useAppDispatch();
  const router = useRouter();
  const [isMounted, setIsMounted] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isMobileSearchOpen, setIsMobileSearchOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const searchRef = useRef<HTMLDivElement>(null);

  const debouncedQuery = useDebounce(searchQuery, 300);
  const { data: searchData, isLoading: isSearching } = useSearchUsers(debouncedQuery);
  const searchResults = searchData?.data.users || [];

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setIsMounted(true);
  }, []);

  // Close search dropdown on outside click
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (searchRef.current && !searchRef.current.contains(e.target as Node)) {
        setIsSearchOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleLogout = () => {
    dispatch(logout());
    router.push('/login');
  };

  const handleSelectUser = (username: string) => {
    setSearchQuery('');
    setIsSearchOpen(false);
    router.push(`/profile/${username}`);
  };

  const clearSearch = () => {
    setSearchQuery('');
    setIsSearchOpen(false);
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border bg-background">
      <div className="flex items-center justify-between h-14 px-4 max-w-7xl mx-auto relative">
        {/* Logo */}
        <Link href="/" className="shrink-0 group">
          <BrandLogo 
            imageSize={28} 
            className="flex items-center gap-2" 
            textClassName="text-md font-semibold hidden sm:inline" 
          />
        </Link>

        {/* Search */}
        <div 
          className={cn(
            "flex-1 relative md:block mx-4 max-w-md",
            isMobileSearchOpen 
              ? "absolute inset-0 z-50 flex items-center bg-background px-4 md:static md:bg-transparent md:px-0 max-w-none md:max-w-md mx-0 md:mx-4" 
              : "hidden md:block"
          )} 
          ref={searchRef}
        >
          {isMobileSearchOpen && (
            <button 
              onClick={() => setIsMobileSearchOpen(false)}
              className="mr-3 p-1 shrink-0 text-muted-foreground hover:text-foreground md:hidden"
            >
              <ArrowLeft size={20} />
            </button>
          )}
          <div className="relative w-full">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" size={16} />
            <Input
              placeholder="Search"
              className="pl-9 pr-8 h-9"
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                setIsSearchOpen(true);
              }}
              onFocus={() => searchQuery && setIsSearchOpen(true)}
            />
            {searchQuery && (
              <button
                onClick={clearSearch}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
              >
                <X size={14} />
              </button>
            )}
          </div>

          {/* Search dropdown */}
          {isSearchOpen && debouncedQuery.length >= 1 && (
            <div className="absolute top-full mt-2 left-0 right-0 bg-card border border-border rounded-lg shadow-lg overflow-hidden z-50">
              {isSearching ? (
                <div className="p-4 text-sm text-muted-foreground text-center">Searching...</div>
              ) : searchResults.length === 0 ? (
                <div className="p-4 text-center">
                  <p className="text-sm font-semibold">No results found</p>
                  <p className="text-xs text-muted-foreground mt-1">Change your keyword</p>
                </div>
              ) : (
                <div className="max-h-[280px] overflow-y-auto [--ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
                  {searchResults.map((u) => (
                    <button
                      key={u.id}
                      onClick={() => handleSelectUser(u.username)}
                      className="flex items-center gap-3 w-full px-4 py-2.5 hover:bg-accent text-left transition-colors"
                    >
                      <Avatar className="w-12 h-12">
                        <AvatarImage src={u.avatarUrl || undefined} alt={u.username} />
                        <AvatarFallback>{getInitial(u.name)}</AvatarFallback>
                      </Avatar>
                      <div>
                        <p className="text-sm font-semibold">{u.name}</p>
                        <p className="text-xs text-muted-foreground">{u.username}</p>
                      </div>
                    </button>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>

        {/* Profile / Auth buttons */}
        <div className="flex items-center gap-4 shrink-0 min-w-[50px] justify-end">
          {/* Mobile Search Trigger */}
          <button 
            className="md:hidden p-1 text-muted-foreground hover:text-foreground"
            onClick={() => setIsMobileSearchOpen(true)}
          >
            <Search size={20} />
          </button>

          {!isMounted ? null : user ? (
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <button className="flex items-center gap-2 hover:opacity-80 transition-opacity outline-none">
                  <Avatar className="w-8 h-8">
                    <AvatarImage src={user.avatarUrl || undefined} alt={user.name} />
                    <AvatarFallback>{getInitial(user.name)}</AvatarFallback>
                  </Avatar>
                  <span className="text-sm font-medium hidden sm:inline">{user.name}</span>
                </button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-48">
                <DropdownMenuItem asChild className="cursor-pointer">
                  <Link href="/me" className="flex items-center w-full">
                    <User className="mr-2 h-4 w-4" />
                    <span>Profile</span>
                  </Link>
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem onClick={handleLogout} className="cursor-pointer text-destructive focus:text-destructive focus:bg-destructive/10">
                  <LogOut className="mr-2 h-4 w-4" />
                  <span>Logout</span>
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          ) : (
            <>
              {/* Desktop Auth */}
              <div className="hidden md:flex items-center gap-3">
                <Button 
                  variant="outline" 
                  className="h-10 px-8 rounded-full font-bold border-neutral-800 text-white hover:bg-neutral-900 transition-all hover:scale-105 active:scale-95" 
                  asChild
                >
                  <Link href="/login">Login</Link>
                </Button>
                <Button 
                  className="h-10 px-8 rounded-full font-bold bg-primary-300 text-white hover:bg-primary-300/90 transition-all hover:scale-105 active:scale-95 shadow-lg shadow-primary-300/20" 
                  asChild
                >
                  <Link href="/register">Register</Link>
                </Button>
              </div>

              {/* Mobile Menu Trigger */}
              <button 
                className="md:hidden p-1 text-muted-foreground hover:text-foreground"
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              >
                {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
              </button>
            </>
          )}
        </div>
      </div>

      {/* Mobile Menu Dropdown (Before Login) */}
      {!user && isMounted && isMobileMenuOpen && !isMobileSearchOpen && (
        <div className="md:hidden absolute top-14 left-0 w-full bg-background border-b border-border p-4 animate-in slide-in-from-top-2">
          <div className="flex gap-3 w-full">
            <Button variant="outline" className="flex-1 h-10 border-neutral-800 rounded-full font-bold active:scale-95 transition-all text-white" asChild>
              <Link href="/login" onClick={() => setIsMobileMenuOpen(false)}>Login</Link>
            </Button>
            <Button className="flex-1 h-10 bg-primary-300 text-white rounded-full font-bold hover:bg-primary-300/90 active:scale-95 transition-all" asChild>
              <Link href="/register" onClick={() => setIsMobileMenuOpen(false)}>Register</Link>
            </Button>
          </div>
        </div>
      )}
    </header>
  );
}
