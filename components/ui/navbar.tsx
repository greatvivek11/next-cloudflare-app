'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from './breadcrumb';
import { Fragment } from 'react';

const Navbar = () => {
  const path = usePathname();
  return (
    <Breadcrumb className="m-4">
      <BreadcrumbList>
        {path === '/' ? (
          <BreadcrumbItem key={'Home'}>
            <BreadcrumbPage>Home</BreadcrumbPage>
          </BreadcrumbItem>
        ) : (
          path.split('/').map((item, index) => {
            if (index === 0)
              return (
                <BreadcrumbItem key={item}>
                  <BreadcrumbLink asChild>
                    <Link href="/">Home</Link>
                  </BreadcrumbLink>
                </BreadcrumbItem>
              );
            if (index === path.split('/').length - 1)
              return (
                <Fragment key={item}>
                  <BreadcrumbSeparator />
                  <BreadcrumbItem key={item}>
                    <BreadcrumbPage className="capitalize">{item}</BreadcrumbPage>
                  </BreadcrumbItem>
                </Fragment>
              );
            return (
              <Fragment key={item}>
                <BreadcrumbSeparator />
                <BreadcrumbItem key={item}>
                  <BreadcrumbLink asChild>
                    <Link className="capitalize" href={`/${item}`}>
                      {item}
                    </Link>
                  </BreadcrumbLink>
                </BreadcrumbItem>
              </Fragment>
            );
          })
        )}
      </BreadcrumbList>
    </Breadcrumb>
  );
};

export default Navbar;
