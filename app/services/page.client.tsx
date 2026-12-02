'use client';
import React from 'react';
import { services, capabilities } from '../profile';
import Header from '../components/Header';
import Footer from '../components/Footer';
import Texts from '../models/Text';
import Cards from '../models/Cards';
import Buttons from '../models/Buttons';
import Swipers from '../models/Swipers';
import Link from 'next/link';

const PageClient = () => {
  return (
    <>
        <Header />
        {/* Simplecards */}
        <section className="py-8 bg-white dark:bg-bgdark">
            <article className='mx-6 sm:mx-8 md:m-auto md:w-2/3 lg:w-4/5 xl:w-2/3 m-auto'>
                <h1><Texts.UnderlinedTitle text='Software para tu operación' size='text-3xl lg:text-6xl mb-12 ml-6' /></h1>
                <article className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4 place-items-center gap-3 xl:gap-6 ">
                {services.map(service => <Cards.SimpleCard key={service.title} {...service} size="w-full h-full" />)}
            </article>

                <Texts.UnderlinedTitle text='Beneficios en cada servicio' size='text-3xl lg:text-4xl mt-12 mb-4 ml-6' />
                <div className='cursor-grab '>
                    <Swipers.SwiperBeneficios />
                </div>
            </article>
        </section>

        <section className='bg-tertiary dark:bg-primary py-16' id='benefits'>
            <section className="w-4/6 md:w-4/5 lg:w-11/12 xl:w-5/6 2xl:w-4/6 m-auto">
                <h2 className="text-center xl:text-left">
                <Texts.UnderlinedTitle text="Tecnologías con las que trabajo" size="text-4xl"  />
                <p className='text-xl text-secondary'>El stack se elige según los procesos, las integraciones y las necesidades de mantenimiento de cada proyecto.</p>
                </h2>
                <article className="grid grid-cols-1 lg:grid-cols-3 xl:grid-cols-4 place-items-center gap-3 xl:gap-6 mt-12">

                    {capabilities.map(capability => <Cards.SimpleCard key={capability.title} {...capability} size="w-full h-full" />)}
                </article>

                <p className='text-xl text-secondary py-6'></p>
                <Link href={'/contact'}>
                    <Buttons.PrimaryButton text='Contacto' />
                </Link>
            </section>
        </section>
        <Footer />
    </>
  )
}

export default PageClient;
