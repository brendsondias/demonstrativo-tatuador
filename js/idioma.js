/* =========================================================
   IDIOMAS DO SITE: português, inglês e espanhol
   - O botão com a bandeira, no topo, troca o site inteiro na hora.
   - Na primeira visita o site abre no idioma do celular/computador da pessoa
     (português, espanhol ou, para qualquer outro idioma, inglês).
     A escolha fica salva para as próximas visitas.
   - Dá para mandar o link já num idioma: site.com/?lang=en  (pt, en ou es)
   - O texto do index.html continua em português. As traduções ficam na lista
     TEXTOS abaixo: [português, inglês, espanhol]. Trocou um texto no index.html?
     Troque também a linha dele aqui (o português precisa ser idêntico).
   ========================================================= */
(function () {
  'use strict';

  const IDIOMAS = {
    pt: { nome: 'Português', html: 'pt-BR' },
    en: { nome: 'English', html: 'en' },
    es: { nome: 'Español', html: 'es' },
  };

  // [português, inglês, espanhol]
  const TEXTOS = [
    // ----- página e cabeçalho -----
    ['Nanquim Studio | Tatuagem, Piercing e Sobrancelha em Goiânia', 'Nanquim Studio | Tattoo, Piercing & Brows in Goiânia', 'Nanquim Studio | Tatuaje, Piercing y Cejas en Goiânia'],
    ['Estúdio privado de tatuagem, piercing e sobrancelha no Setor Bueno, Goiânia. Realismo, colorida e geek. Nota 4,9 no Google. Orçamento pelo WhatsApp.',
      'Private tattoo, piercing and brow studio in Setor Bueno, Goiânia. Realism, color and geek. Rated 4.9 on Google. Quotes on WhatsApp.',
      'Estudio privado de tatuaje, piercing y cejas en Setor Bueno, Goiânia. Realismo, color y geek. Nota 4,9 en Google. Presupuesto por WhatsApp.'],
    ['Nanquim Studio, início', 'Nanquim Studio, home', 'Nanquim Studio, inicio'],
    ['Navegação principal', 'Main navigation', 'Navegación principal'],
    ['Navegação mobile', 'Mobile navigation', 'Navegación móvil'],
    ['Estilos', 'Styles', 'Estilos'],
    ['Dúvidas', 'Questions', 'Dudas'],
    ['Sobre', 'About', 'Nosotros'],
    ['Sobre nós', 'About us', 'Sobre nosotros'],
    ['Artistas', 'Artists', 'Artistas'],
    ['Avaliações', 'Reviews', 'Reseñas'],
    ['Orçamento', 'Quote', 'Presupuesto'],
    ['Contato', 'Contact', 'Contacto'],
    ['Instagram do estúdio', 'Studio Instagram', 'Instagram del estudio'],
    ['Orçar tattoo', 'Get a quote', 'Cotizar'],
    ['Abrir menu', 'Open menu', 'Abrir menú'],
    ['Fechar menu', 'Close menu', 'Cerrar menú'],
    ['Idioma', 'Language', 'Idioma'],

    // ----- topo (hero) -----
    ['Apresentação', 'Introduction', 'Presentación'],
    ['Role para baixo', 'Scroll down', 'Desliza hacia abajo'],
    ['Tatuagem, Piercing & Sobrancelha · Setor Bueno, Goiânia', 'Tattoo, Piercing & Brows · Setor Bueno, Goiânia', 'Tatuaje, Piercing y Cejas · Setor Bueno, Goiânia'],
    ['Sua história', 'Your story', 'Tu historia'],
    ['em forma de', 'turned into', 'hecha'],
    ['arte,', 'art,', 'arte,'],
    ['na sua pele.', 'on your skin.', 'en tu piel.'],
    ['Arte autoral, realismo e cor de outro nível, num estúdio privado e geek onde todo mundo é bem-vindo.',
      'Original art, next-level realism and color, in a private geek studio where everyone is welcome.',
      'Arte de autor, realismo y color de otro nivel, en un estudio privado y geek donde todos son bienvenidos.'],
    ['Orçar minha tattoo', 'Get my tattoo quote', 'Cotizar mi tatuaje'],
    ['Ver portfólio', 'See portfolio', 'Ver portafolio'],
    ['Destaques', 'Highlights', 'Destacados'],
    ['no Google em', 'on Google from', 'en Google con'],
    ['avaliações', 'reviews', 'reseñas'],
    ['anos', 'years', 'años'],
    ['de tatuagem e piercing', 'of tattoo and piercing', 'de tatuaje y piercing'],
    ['prêmios em convenções', 'convention awards', 'premios en convenciones'],

    // ----- faixa e estilos -----
    ['Realismo preto e cinza', 'Black & grey realism', 'Realismo en negro y gris'],
    ['Colorida', 'Color', 'A color'],
    ['Design de sobrancelha', 'Brow design', 'Diseño de cejas'],
    ['O que a gente', 'What we', 'Lo que'],
    ['faz de melhor', 'do best', 'mejor hacemos'],
    ['Retratos e cenas com profundidade de foto, sombra por sombra.', 'Portraits and scenes with photo-like depth, shade by shade.', 'Retratos y escenas con profundidad de foto, sombra por sombra.'],
    ['Cor viva, saturada e que continua bonita depois de cicatrizada.', 'Bold, saturated color that stays beautiful after healing.', 'Color vivo y saturado que sigue bonito después de cicatrizar.'],
    ['Seu personagem, seu jogo, sua saga. Desenhado por quem também é fã.', 'Your character, your game, your saga. Drawn by people who are fans too.', 'Tu personaje, tu juego, tu saga. Dibujado por quien también es fan.'],
    ['Perfuração com técnica premiada e joia escolhida com você.', 'Award-winning piercing technique and jewelry chosen with you.', 'Perforación con técnica premiada y joya elegida contigo.'],
    ['Exemplo de tatuagem realista em preto e cinza', 'Example of a black and grey realism tattoo', 'Ejemplo de tatuaje realista en negro y gris'],
    ['Exemplo de tatuagem colorida', 'Example of a color tattoo', 'Ejemplo de tatuaje a color'],
    ['Exemplo de tatuagem geek', 'Example of a geek tattoo', 'Ejemplo de tatuaje geek'],
    ['Exemplo de piercing', 'Example of a piercing', 'Ejemplo de piercing'],
    ['Arte da equipe', 'Art by our team', 'Arte del equipo'],
    ['ver', 'view', 'ver'],

    // ----- dúvidas (cards que viram) -----
    ['Vira o card.', 'Flip the card.', 'Gira la tarjeta.'],
    ['A gente responde.', 'We answer.', 'Te respondemos.'],
    ['Toque para ver', 'Tap to see', 'Toca para ver'],
    ['“Não tenho o desenho pronto.”', '“I don’t have a design ready.”', '“No tengo el diseño listo.”'],
    ['Tranquilo', 'No problem', 'Tranquilo'],
    ['Manda a ideia, o print do personagem ou uma referência. A arte é criada junto com você.', 'Send us the idea, a screenshot of the character or a reference. The art is created together with you.', 'Mándanos la idea, la captura del personaje o una referencia. El arte se crea junto contigo.'],
    ['“E se não ficar bom em mim?”', '“What if it doesn’t look good on me?”', '“¿Y si no me queda bien?”'],
    ['Teste antes', 'Try it first', 'Pruébalo antes'],
    ['A gente aplica o decalque na pele e só começa quando você aprovar.', 'We apply the stencil to your skin and only start once you approve it.', 'Aplicamos el calco en la piel y solo empezamos cuando lo apruebes.'],
    ['“Tenho medo de infeccionar.”', '“I’m afraid of infection.”', '“Tengo miedo de que se infecte.”'],
    ['Pode ficar tranquilo', 'Rest easy', 'Puedes estar tranquilo'],
    ['Material descartável, biossegurança e tudo dentro das normas da Vigilância Sanitária.', 'Disposable materials, biosafety and everything up to health authority standards.', 'Material desechable, bioseguridad y todo según las normas sanitarias.'],
    ['“Tenho receio de não me sentir à vontade.”', '“I’m worried I won’t feel comfortable.”', '“Me preocupa no sentirme cómodo.”'],
    ['Aqui é sua casa', 'Make yourself at home', 'Aquí estás en casa'],
    ['Estúdio privado, inclusivo e LGBTQ+ friendly. Aqui todo mundo é bem-vindo.', 'A private, inclusive, LGBTQ+ friendly studio. Everyone is welcome here.', 'Estudio privado, inclusivo y LGBTQ+ friendly. Aquí todos son bienvenidos.'],
    ['“É minha primeira tattoo.”', '“It’s my first tattoo.”', '“Es mi primer tatuaje.”'],
    ['Relaxa', 'Relax', 'Relájate'],
    ['Cada etapa é explicada e a gente acompanha sua cicatrização pelo WhatsApp.', 'Every step is explained and we follow your healing on WhatsApp.', 'Te explicamos cada paso y seguimos tu cicatrización por WhatsApp.'],

    // ----- sobre nós -----
    ['O estúdio geek que você', 'The geek studio you’ve', 'El estudio geek que'],
    ['estava procurando.', 'been looking for.', 'estabas buscando.'],
    ['Quem somos', 'Who we are', 'Quiénes somos'],
    ['Um estúdio privado, feito por artistas apaixonados pelo que fazem, com um objetivo: te dar a melhor experiência de tatuagem possível.',
      'A private studio, run by artists who love what they do, with one goal: giving you the best tattoo experience possible.',
      'Un estudio privado, hecho por artistas apasionados por lo que hacen, con un objetivo: darte la mejor experiencia de tatuaje posible.'],
    ['anos de estrada', 'years on the road', 'años de trayectoria'],
    ['Uma década de tatuagem e piercing unindo criatividade, técnica e tecnologia numa arte que fica bonita a vida toda.',
      'A decade of tattooing and piercing, bringing together creativity, technique and technology in art that looks good for life.',
      'Una década de tatuaje y piercing uniendo creatividad, técnica y tecnología en un arte que queda bonito toda la vida.'],
    ['Seu lugar', 'Your place', 'Tu lugar'],
    ['Ambiente acolhedor, descontraído e seguro, onde todas as identidades de gênero e orientações sexuais são bem-vindas.',
      'A welcoming, relaxed and safe space where all gender identities and sexual orientations are welcome.',
      'Un ambiente acogedor, relajado y seguro, donde todas las identidades de género y orientaciones sexuales son bienvenidas.'],
    ['Vem pra cá', 'Come visit', 'Ven a vernos'],
    ['Do seu personagem favorito a uma obra-prima só sua, a Nanquim é o lugar certo.', 'From your favorite character to a one-of-a-kind masterpiece, Nanquim is the right place.', 'De tu personaje favorito a una obra maestra solo tuya, Nanquim es el lugar indicado.'],
    ['Abrir o endereço do estúdio no Google Maps', 'Open the studio address in Google Maps', 'Abrir la dirección del estudio en Google Maps'],
    ['Mapa com o endereço do estúdio', 'Map with the studio address', 'Mapa con la dirección del estudio'],
    ['Como chegar', 'Directions', 'Cómo llegar'],

    // ----- artistas -----
    ['Quem vai', 'Who will', 'Quién va a'],
    ['cuidar de você', 'take care of you', 'cuidar de ti'],
    ['Tatuadora', 'Tattoo artist', 'Tatuadora'],
    ['Tatuador', 'Tattoo artist', 'Tatuador'],
    ['Body piercer e designer de sobrancelha', 'Body piercer and brow designer', 'Body piercer y diseñadora de cejas'],
    ['Bia Rocha no estúdio', 'Bia Rocha at the studio', 'Bia Rocha en el estudio'],
    ['Léo Martins no estúdio', 'Léo Martins at the studio', 'Léo Martins en el estudio'],
    ['Especialista em realismo preto e cinza. Paciência e detalhe para quem chega ansioso na primeira tattoo.',
      'Black and grey realism specialist. Patience and detail for anyone nervous about their first tattoo.',
      'Especialista en realismo en negro y gris. Paciencia y detalle para quien llega nervioso a su primer tatuaje.'],
    ['anos de cor, comics e animes. Premiado', 'years of color, comics and anime. Awarded', 'años de color, cómics y anime. Premiado'],
    ['vezes em convenções de alto nível.', 'times at top-level conventions.', 'veces en convenciones de alto nivel.'],
    ['8 anos de cor, comics e animes. Premiado 12 vezes em convenções de alto nível.', '8 years of color, comics and anime. Awarded 12 times at top-level conventions.', '8 años de color, cómics y anime. Premiado 12 veces en convenciones de alto nivel.'],
    ['Mais de', 'Over', 'Más de'],
    ['anos de perfuração com técnica e leveza. Premiada em convenções de tatuagem e piercing.', 'years of piercing with skill and a light touch. Awarded at tattoo and piercing conventions.', 'años perforando con técnica y suavidad. Premiada en convenciones de tatuaje y piercing.'],
    ['Mais de 10 anos de perfuração com técnica e leveza. Premiada em convenções de tatuagem e piercing.', 'Over 10 years of piercing with skill and a light touch. Awarded at tattoo and piercing conventions.', 'Más de 10 años perforando con técnica y suavidad. Premiada en convenciones de tatuaje y piercing.'],
    ['Agendar piercing', 'Book a piercing', 'Agendar piercing'],
    ['Especialidades', 'Specialties', 'Especialidades'],
    ['Fechamento de braço e antebraço', 'Full arm and forearm sleeves', 'Mangas de brazo y antebrazo'],
    ['Mitologia, animais e retratos', 'Mythology, animals and portraits', 'Mitología, animales y retratos'],
    ['Dark, caveiras e máscaras', 'Dark, skulls and masks', 'Dark, calaveras y máscaras'],
    ['Primeira tattoo sem pressa', 'First tattoo, no rush', 'Primer tatuaje sin prisa'],
    ['Tattoo colorida', 'Color tattoo', 'Tatuaje a color'],
    ['Anime e mangá', 'Anime and manga', 'Anime y manga'],
    ['Comics e cartoon', 'Comics and cartoons', 'Cómics y cartoon'],
    ['Personagens geek do seu jeito', 'Geek characters your way', 'Personajes geek a tu manera'],
    ['12 prêmios em convenções', '12 convention awards', '12 premios en convenciones'],
    ['Piercings de orelha', 'Ear piercings', 'Piercings de oreja'],
    ['Nariz, lábio e sobrancelha', 'Nose, lip and eyebrow', 'Nariz, labio y ceja'],
    ['Composição de orelha completa', 'Full ear curation', 'Composición de oreja completa'],
    ['Premiada em convenções', 'Award-winning at conventions', 'Premiada en convenciones'],
    ['Ver mais no Instagram', 'See more on Instagram', 'Ver más en Instagram'],
    ['Chamar no WhatsApp', 'Message on WhatsApp', 'Escribir por WhatsApp'],
    ['Agendar no WhatsApp', 'Book on WhatsApp', 'Agendar por WhatsApp'],
    ['Ver trabalhos e especialidades', 'See work and specialties', 'Ver trabajos y especialidades'],
    ['Fechar', 'Close', 'Cerrar'],
    ['Deslize para ver mais →', 'Swipe to see more →', 'Desliza para ver más →'],

    // ----- avaliações -----
    ['Quem faz a primeira,', 'Get your first one here,', 'Quien se hace la primera,'],
    ['volta.', 'and you’ll be back.', 'vuelve.'],
    ['Nota 4,9 em 187 avaliações no Google. Ver no Google Maps', 'Rated 4.9 from 187 Google reviews. See on Google Maps', 'Nota 4,9 en 187 reseñas de Google. Ver en Google Maps'],
    ['avaliações no Google', 'Google reviews', 'reseñas en Google'],
    ['Ver no Google Maps', 'See on Google Maps', 'Ver en Google Maps'],
    ['5 de 5 estrelas', '5 out of 5 stars', '5 de 5 estrellas'],
    ['Cheguei tremendo e a Bia foi de uma calma absurda. Saí com a rosa do jeitinho que eu queria e já marquei a próxima.',
      'I showed up shaking and Bia was incredibly calm. I left with the rose exactly how I wanted it and already booked the next one.',
      'Llegué temblando y Bia tuvo una calma increíble. Salí con la rosa justo como la quería y ya agendé la próxima.'],
    ['Primeira tattoo, com a Bia', 'First tattoo, with Bia', 'Primer tatuaje, con Bia'],
    ['Fiz o helix com a Duda. Mão leve, tudo descartável aberto na minha frente e explicou o pós direitinho.',
      'Got my helix done with Duda. Light hand, everything disposable opened in front of me, and she explained the aftercare clearly.',
      'Me hice el helix con Duda. Mano suave, todo desechable abierto frente a mí y me explicó bien los cuidados.'],
    ['Piercing com a Duda', 'Piercing with Duda', 'Piercing con Duda'],
    ['Fechei o braço inteiro com a Bia em cinco sessões. Ela redesenhou a composição duas vezes até encaixar certinho no músculo, e cada sessão começava no horário. Cicatrizou muito bem e o preto e cinza continua com contraste depois de um ano. Melhor estúdio de Goiânia, sem exagero.',
      'Finished a full sleeve with Bia in five sessions. She redrew the composition twice until it fit the muscle perfectly, and every session started on time. It healed really well and the black and grey still has contrast a year later. Best studio in Goiânia, no exaggeration.',
      'Cerré el brazo entero con Bia en cinco sesiones. Rediseñó la composición dos veces hasta que encajó perfecto en el músculo, y cada sesión empezaba a la hora. Cicatrizó muy bien y el negro y gris sigue con contraste después de un año. El mejor estudio de Goiânia, sin exagerar.'],
    ['Fechamento de braço', 'Full sleeve', 'Manga completa'],
    ['Cor forte, traço limpo e o estúdio é lindo. Estacionamento fácil ali no Bueno.', 'Strong color, clean lines and a beautiful studio. Easy parking there in Bueno.', 'Color intenso, trazo limpio y el estudio es precioso. Fácil estacionar ahí en Bueno.'],
    ['Mandei a ideia num sábado e no mesmo dia já tinha orçamento e data pelo WhatsApp.', 'I sent my idea on a Saturday and had a quote and a date on WhatsApp the same day.', 'Mandé la idea un sábado y el mismo día ya tenía presupuesto y fecha por WhatsApp.'],
    ['Tattoo no antebraço', 'Forearm tattoo', 'Tatuaje en el antebrazo'],
    ['Levei um print do Zoro e o Léo criou uma arte só minha. Ficou insano!', 'I brought a screenshot of Zoro and Léo created a piece just for me. It came out insane!', 'Llevé una captura de Zoro y Léo creó un arte solo mío. ¡Quedó increíble!'],
    ['Anime, com o Léo', 'Anime, with Léo', 'Anime, con Léo'],
    ['Fiz a composição da orelha inteira e aproveitei para fazer a sobrancelha no mesmo dia. A Duda me ajudou a escolher cada joia, tudo de titânio, e uma semana depois mandou mensagem perguntando como estava a cicatrização. Atendimento que não se encontra fácil.',
      'I did a full ear curation and got my brows done the same day. Duda helped me pick every piece of jewelry, all titanium, and a week later she messaged me to ask how the healing was going. Service like this is hard to find.',
      'Me hice la composición de toda la oreja y aproveché para arreglarme las cejas el mismo día. Duda me ayudó a elegir cada joya, todas de titanio, y una semana después me escribió para preguntar cómo iba la cicatrización. Una atención difícil de encontrar.'],
    ['Piercing e sobrancelha', 'Piercing and brows', 'Piercing y cejas'],
    ['Lugar acolhedor, equipe respeitosa e café bom enquanto espera. Me senti em casa.', 'Welcoming place, respectful team and good coffee while you wait. I felt at home.', 'Lugar acogedor, equipo respetuoso y buen café mientras esperas. Me sentí como en casa.'],
    ['Já são quatro tattoos coloridas com o Léo e a cor continua viva em todas.', 'Four color tattoos with Léo so far, and the color is still vibrant in all of them.', 'Ya son cuatro tatuajes a color con Léo y el color sigue vivo en todos.'],
    ['4 tattoos no estúdio', '4 tattoos at the studio', '4 tatuajes en el estudio'],
    ['Retrato do meu avô com a Bia. Minha família inteira chorou quando viu. Parece foto.', 'Portrait of my grandfather by Bia. My whole family cried when they saw it. It looks like a photo.', 'Retrato de mi abuelo con Bia. Toda mi familia lloró cuando lo vio. Parece una foto.'],
    ['Retrato realista, com a Bia', 'Realistic portrait, with Bia', 'Retrato realista, con Bia'],
    ['Pontuais, organizados e muito cuidadosos com a higiene. Nota dez do começo ao fim.', 'Punctual, organized and very careful with hygiene. Top marks from start to finish.', 'Puntuales, organizados y muy cuidadosos con la higiene. Un diez de principio a fin.'],
    ['Vim de Anápolis só para tatuar aqui e valeu cada quilômetro. Obrigada pelo carinho!', 'I came from Anápolis just to get tattooed here and it was worth every kilometer. Thanks for the care!', 'Vine desde Anápolis solo para tatuarme aquí y valió cada kilómetro. ¡Gracias por el cariño!'],
    ['Primeira tattoo', 'First tattoo', 'Primer tatuaje'],

    // ----- orçamento -----
    ['Monte seu pedido', 'Build your request', 'Arma tu pedido'],
    ['em 3 toques', 'in 3 taps', 'en 3 toques'],
    ['Escolha as opções, confira a mensagem e envie no WhatsApp. Sem compromisso.', 'Pick the options, check the message and send it on WhatsApp. No commitment.', 'Elige las opciones, revisa el mensaje y envíalo por WhatsApp. Sin compromiso.'],
    ['de 3 escolhidos', 'of 3 chosen', 'de 3 elegidos'],
    ['Pronto! É só enviar', 'Done! Just send it', '¡Listo! Solo envíalo'],
    ['Estilo', 'Style', 'Estilo'],
    ['Ainda não sei', 'Not sure yet', 'Aún no sé'],
    ['Local do corpo', 'Body placement', 'Zona del cuerpo'],
    ['Marcar no corpo 3D', 'Mark it on the 3D body', 'Marcar en el cuerpo 3D'],
    ['Corpo 3D indisponível, use as opções', '3D body unavailable, use the options', 'Cuerpo 3D no disponible, usa las opciones'],
    ['Braço', 'Arm', 'Brazo'],
    ['Perna', 'Leg', 'Pierna'],
    ['Costela', 'Ribs', 'Costillas'],
    ['Outro', 'Other', 'Otro'],
    ['Tamanho', 'Size', 'Tamaño'],
    ['Pequena (até 7 cm)', 'Small (up to 7 cm)', 'Pequeño (hasta 7 cm)'],
    ['Média (8 a 15 cm)', 'Medium (8 to 15 cm)', 'Mediano (8 a 15 cm)'],
    ['Grande (15 cm ou mais)', 'Large (15 cm or more)', 'Grande (15 cm o más)'],
    ['opcional', 'optional', 'opcional'],
    ['Orelha', 'Ear', 'Oreja'],
    ['Lábio', 'Lip', 'Labio'],
    ['Umbigo', 'Belly button', 'Ombligo'],
    ['Outro local', 'Somewhere else', 'Otro lugar'],
    ['Nariz', 'Nose', 'Nariz'],
    ['Sua mensagem', 'Your message', 'Tu mensaje'],
    ['Enviar no WhatsApp', 'Send on WhatsApp', 'Enviar por WhatsApp'],
    ['Tem o print do personagem salvo no celular? Manda junto na conversa.', 'Got a screenshot of the character on your phone? Send it in the chat.', '¿Tienes la captura del personaje en el celular? Mándala en la conversación.'],

    // ----- corpo 3D -----
    ['Onde vai ser a', 'Where will your', '¿Dónde va a ir el'],
    ['tattoo?', 'tattoo go?', 'tatuaje?'],
    ['Tipo de corpo', 'Body type', 'Tipo de cuerpo'],
    ['Feminino', 'Female', 'Femenino'],
    ['Masculino', 'Male', 'Masculino'],
    ['Frente', 'Front', 'Frente'],
    ['Virar', 'Turn', 'Girar'],
    ['Afastar', 'Zoom out', 'Alejar'],
    ['Aproximar', 'Zoom in', 'Acercar'],
    ['Arraste para girar · pinça para zoom · toque para marcar', 'Drag to rotate · pinch to zoom · tap to mark', 'Arrastra para girar · pellizca para zoom · toca para marcar'],
    ['Arraste para girar · roda do mouse para zoom · clique para marcar', 'Drag to rotate · scroll to zoom · click to mark', 'Arrastra para girar · rueda del mouse para zoom · haz clic para marcar'],
    ['Carregando o corpo 3D…', 'Loading the 3D body…', 'Cargando el cuerpo 3D…'],
    ['Não foi possível carregar o corpo 3D. Use as opções do formulário.', 'Couldn’t load the 3D body. Use the form options.', 'No se pudo cargar el cuerpo 3D. Usa las opciones del formulario.'],
    ['Locais marcados', 'Marked spots', 'Lugares marcados'],
    ['Toque em um ou mais lugares do corpo. Pode marcar mais de um.', 'Tap one or more spots on the body. You can mark more than one.', 'Toca uno o más lugares del cuerpo. Puedes marcar más de uno.'],
    ['Limpar', 'Clear', 'Limpiar'],
    ['Usar esses locais', 'Use these spots', 'Usar estos lugares'],
    ['Usar esse local', 'Use this spot', 'Usar este lugar'],

    // ----- perguntas frequentes -----
    ['Antes de', 'Before you', 'Antes de'],
    ['marcar', 'book', 'agendar'],
    ['Quanto custa uma tatuagem?', 'How much does a tattoo cost?', '¿Cuánto cuesta un tatuaje?'],
    ['Depende do tamanho, do estilo e do local do corpo. O orçamento pelo WhatsApp é rápido e sem compromisso.', 'It depends on the size, style and placement. A quote on WhatsApp is quick and with no commitment.', 'Depende del tamaño, el estilo y la zona del cuerpo. El presupuesto por WhatsApp es rápido y sin compromiso.'],
    ['Vocês parcelam?', 'Do you offer installments?', '¿Aceptan pagos en cuotas?'],
    ['As formas de pagamento são combinadas junto com o orçamento, pelo WhatsApp.', 'Payment options are arranged along with the quote, on WhatsApp.', 'Las formas de pago se acuerdan junto con el presupuesto, por WhatsApp.'],
    ['Faço piercing no mesmo lugar?', 'Can I get a piercing at the same place?', '¿Puedo hacerme un piercing en el mismo lugar?'],
    ['Sim, com a nossa body piercer, no mesmo estúdio. E ainda dá para fazer a sobrancelha.', 'Yes, with our body piercer, in the same studio. You can even get your brows done.', 'Sí, con nuestra body piercer, en el mismo estudio. Y también puedes arreglarte las cejas.'],
    ['Preciso levar o desenho?', 'Do I need to bring a design?', '¿Tengo que llevar el diseño?'],
    ['Não. Uma ideia já basta, a arte é criada com você.', 'No. An idea is enough, the art is created with you.', 'No. Basta con una idea, el arte se crea contigo.'],
    ['Vocês tatuam personagens de anime, jogo e HQ?', 'Do you tattoo anime, game and comic characters?', '¿Tatúan personajes de anime, videojuegos y cómics?'],
    ['É a nossa especialidade. Fala qual é o seu.', 'It’s our specialty. Tell us yours.', 'Es nuestra especialidad. Dinos cuál es el tuyo.'],
    ['Preciso agendar?', 'Do I need to book?', '¿Necesito agendar?'],
    ['Sim. O estúdio é privado e atende só com hora marcada.', 'Yes. The studio is private and works by appointment only.', 'Sí. El estudio es privado y atiende solo con cita.'],
    ['O estúdio é um lugar seguro para mim?', 'Is the studio a safe place for me?', '¿El estudio es un lugar seguro para mí?'],
    ['Sim. Somos um espaço inclusivo, onde todas as identidades de gênero e orientações sexuais são bem-vindas.', 'Yes. We’re an inclusive space where all gender identities and sexual orientations are welcome.', 'Sí. Somos un espacio inclusivo, donde todas las identidades de género y orientaciones sexuales son bienvenidas.'],

    // ----- rodapé -----
    ['Contato, endereço e horário', 'Contact, address and hours', 'Contacto, dirección y horario'],
    ['Horário', 'Opening hours', 'Horario'],
    ['Confira o horário', 'Check our hours', 'Consulta el horario'],
    ['Terça a sábado', 'Tuesday to Saturday', 'Martes a sábado'],
    ['13h30 às 18h30', '1:30 pm to 6:30 pm', '13:30 a 18:30'],
    ['Domingo e segunda', 'Sunday and Monday', 'Domingo y lunes'],
    ['Fechado', 'Closed', 'Cerrado'],
    ['Fechado agora · mande mensagem mesmo assim', 'Closed now · message us anyway', 'Cerrado ahora · escríbenos igual'],
    ['Endereço', 'Address', 'Dirección'],
    ['Av. T-10, 1250, Sala 3', 'Av. T-10, 1250, Suite 3', 'Av. T-10, 1250, Sala 3'],
    ['Abrir no Maps →', 'Open in Maps →', 'Abrir en Maps →'],
    ['Tatuagem', 'Tattoo', 'Tatuaje'],
    ['Voltar ao topo ↑', 'Back to top ↑', 'Volver arriba ↑'],

    // ----- mensagens prontas dos links de WhatsApp -----
    ['Olá! Vim pelo site.', 'Hi! I found you through the website.', '¡Hola! Los encontré por la web.'],
    ['Olá, Bia! Vim pelo site.', 'Hi, Bia! I found you through the website.', '¡Hola, Bia! Te encontré por la web.'],
    ['Olá, Léo! Vim pelo site.', 'Hi, Léo! I found you through the website.', '¡Hola, Léo! Te encontré por la web.'],

    // ----- versão com um tatuador só -----
    ['Nanquim Studio | Tatuagem Fine Line, Realismo e Geek em Goiânia', 'Nanquim Studio | Fine Line, Realism & Geek Tattoos in Goiânia', 'Nanquim Studio | Tatuajes Fine Line, Realismo y Geek en Goiânia'],
    ['Estúdio privado de tatuagem no Setor Bueno, Goiânia. Fine line, realismo, geek, colorido e homenagem com o tatuador Léo Martins. Nota 4,9 no Google. Orçamento pelo WhatsApp.',
      'Private tattoo studio in Setor Bueno, Goiânia. Fine line, realism, geek, color and memorial tattoos by artist Léo Martins. Rated 4.9 on Google. Quotes on WhatsApp.',
      'Estudio privado de tatuaje en Setor Bueno, Goiânia. Fine line, realismo, geek, color y homenaje con el tatuador Léo Martins. Nota 4,9 en Google. Presupuesto por WhatsApp.'],
    ['Estúdio de tatuagem · Setor Bueno, Goiânia', 'Tattoo studio · Setor Bueno, Goiânia', 'Estudio de tatuaje · Setor Bueno, Goiânia'],
    ['Fine line, realismo, geek, cor e homenagem, do desenho à última sessão com o mesmo tatuador, num estúdio privado onde todo mundo é bem-vindo.',
      'Fine line, realism, geek, color and memorial pieces, from sketch to final session with the same artist, in a private studio where everyone is welcome.',
      'Fine line, realismo, geek, color y homenaje, del boceto a la última sesión con el mismo tatuador, en un estudio privado donde todos son bienvenidos.'],
    ['de tatuagem', 'of tattooing', 'de tatuaje'],
    ['Fine line', 'Fine line', 'Fine line'],
    ['Realismo', 'Realism', 'Realismo'],
    ['Geek', 'Geek', 'Geek'],
    ['Colorido', 'Color', 'A color'],
    ['Homenagem', 'Memorial', 'Homenaje'],
    ['Arte autoral', 'Original art', 'Arte de autor'],
    ['O que eu', 'What I', 'Lo que'],
    ['faço de melhor', 'do best', 'mejor hago'],
    ['Traço fino e delicado para frases, flores, símbolos e desenhos minimalistas.', 'Fine, delicate linework for quotes, flowers, symbols and minimalist designs.', 'Trazo fino y delicado para frases, flores, símbolos y diseños minimalistas.'],
    ['Seu personagem, seu jogo, sua saga. Desenhado por quem também é fã.', 'Your character, your game, your saga. Drawn by someone who’s a fan too.', 'Tu personaje, tu juego, tu saga. Dibujado por alguien que también es fan.'],
    ['Um nome, uma data, um retrato. Para levar com você quem marcou a sua história.', 'A name, a date, a portrait. To carry with you the people who shaped your story.', 'Un nombre, una fecha, un retrato. Para llevar contigo a quien marcó tu historia.'],
    ['Exemplo de tatuagem fine line', 'Example of a fine line tattoo', 'Ejemplo de tatuaje fine line'],
    ['Exemplo de tatuagem realista', 'Example of a realism tattoo', 'Ejemplo de tatuaje realista'],
    ['Exemplo de tatuagem de homenagem', 'Example of a memorial tattoo', 'Ejemplo de tatuaje de homenaje'],
    ['Arte do Léo', 'Art by Léo', 'Arte de Léo'],
    ['Um estúdio privado, de um tatuador só, com um objetivo: te dar a melhor experiência de tatuagem possível, do primeiro rabisco à cicatrização.',
      'A private, one-artist studio with one goal: giving you the best tattoo experience possible, from the first sketch to healing.',
      'Un estudio privado, de un solo tatuador, con un objetivo: darte la mejor experiencia de tatuaje posible, del primer boceto a la cicatrización.'],
    ['Uma década de tatuagem unindo criatividade, técnica e tecnologia numa arte que fica bonita a vida toda.',
      'A decade of tattooing, bringing together creativity, technique and technology in art that looks good for life.',
      'Una década de tatuaje uniendo creatividad, técnica y tecnología en un arte que queda bonito toda la vida.'],
    ['Tatuador e fundador', 'Tattoo artist and founder', 'Tatuador y fundador'],
    ['anos de tatuagem, do traço fino ao realismo. Premiado', 'years of tattooing, from fine line to realism. Awarded', 'años de tatuaje, del trazo fino al realismo. Premiado'],
    ['vezes em convenções e atende cada cliente do começo ao fim.', 'times at conventions, and takes care of every client from start to finish.', 'veces en convenciones y atiende a cada cliente de principio a fin.'],
    ['10 anos de tatuagem, do traço fino ao realismo. Premiado 14 vezes em convenções e atende cada cliente do começo ao fim.',
      '10 years of tattooing, from fine line to realism. Awarded 14 times at conventions, and takes care of every client from start to finish.',
      '10 años de tatuaje, del trazo fino al realismo. Premiado 14 veces en convenciones y atiende a cada cliente de principio a fin.'],
    ['Geek, anime e games', 'Geek, anime and games', 'Geek, anime y videojuegos'],
    ['Homenagens e retratos', 'Memorials and portraits', 'Homenajes y retratos'],
    ['Trabalho 1 do Léo Martins', 'Work 1 by Léo Martins', 'Trabajo 1 de Léo Martins'],
    ['Trabalho 2 do Léo Martins', 'Work 2 by Léo Martins', 'Trabajo 2 de Léo Martins'],
    ['Trabalho 3 do Léo Martins', 'Work 3 by Léo Martins', 'Trabajo 3 de Léo Martins'],
    ['Trabalho 4 do Léo Martins', 'Work 4 by Léo Martins', 'Trabajo 4 de Léo Martins'],
    ['Cheguei tremendo e o Léo foi de uma calma absurda. Saí com a rosa em fine line do jeitinho que eu queria e já marquei a próxima.',
      'I showed up shaking and Léo was incredibly calm. I left with the fine line rose exactly how I wanted it and already booked the next one.',
      'Llegué temblando y Léo tuvo una calma increíble. Salí con la rosa fine line justo como la quería y ya agendé la próxima.'],
    ['Primeira tattoo, fine line', 'First tattoo, fine line', 'Primer tatuaje, fine line'],
    ['Fiz uma frase em fine line no pulso. Traço fininho e reto, tudo descartável aberto na minha frente e ele explicou o pós direitinho.',
      'Got a fine line quote on my wrist. Thin, straight lines, everything disposable opened in front of me, and he explained the aftercare clearly.',
      'Me hice una frase fine line en la muñeca. Trazo finito y recto, todo desechable abierto frente a mí y me explicó bien los cuidados.'],
    ['Frase no pulso', 'Wrist quote', 'Frase en la muñeca'],
    ['Fechei o braço inteiro com o Léo em cinco sessões. Ele redesenhou a composição duas vezes até encaixar certinho no músculo, e cada sessão começava no horário. Cicatrizou muito bem e o preto e cinza continua com contraste depois de um ano. Melhor estúdio de Goiânia, sem exagero.',
      'Finished a full sleeve with Léo in five sessions. He redrew the composition twice until it fit the muscle perfectly, and every session started on time. It healed really well and the black and grey still has contrast a year later. Best studio in Goiânia, no exaggeration.',
      'Cerré el brazo entero con Léo en cinco sesiones. Rediseñó la composición dos veces hasta que encajó perfecto en el músculo, y cada sesión empezaba a la hora. Cicatrizó muy bien y el negro y gris sigue con contraste después de un año. El mejor estudio de Goiânia, sin exagerar.'],
    ['Tattoo geek', 'Geek tattoo', 'Tatuaje geek'],
    ['Tatuei a data e a letra da minha mãe, tirada de um bilhete antigo. O Léo ouviu a história com calma, ajustou cada detalhe comigo e uma semana depois mandou mensagem perguntando como estava a cicatrização. Atendimento que não se encontra fácil.',
      'I got my mom’s handwriting and a date, taken from an old note. Léo listened to the story patiently, adjusted every detail with me, and a week later messaged me to ask how the healing was going. Service like this is hard to find.',
      'Me tatué la fecha y la letra de mi mamá, sacada de una nota antigua. Léo escuchó la historia con calma, ajustó cada detalle conmigo y una semana después me escribió para preguntar cómo iba la cicatrización. Una atención difícil de encontrar.'],
    ['Homenagem à mãe', 'Tribute to mom', 'Homenaje a mamá'],
    ['Lugar acolhedor, atendimento respeitoso e café bom enquanto espera. Me senti em casa.', 'Welcoming place, respectful service and good coffee while you wait. I felt at home.', 'Lugar acogedor, atención respetuosa y buen café mientras esperas. Me sentí como en casa.'],
    ['Retrato do meu avô com o Léo. Minha família inteira chorou quando viu. Parece foto.', 'Portrait of my grandfather by Léo. My whole family cried when they saw it. It looks like a photo.', 'Retrato de mi abuelo con Léo. Toda mi familia lloró cuando lo vio. Parece una foto.'],
    ['Homenagem em realismo', 'Realistic memorial', 'Homenaje realista'],
    ['Faz tatuagem de homenagem com retrato?', 'Do you do memorial portrait tattoos?', '¿Haces tatuajes de homenaje con retrato?'],
    ['Sim. Pode mandar a foto, a data ou a letra da pessoa e a arte é montada com você, com todo o cuidado.', 'Yes. Send the photo, the date or the person’s handwriting and the art is put together with you, with great care.', 'Sí. Puedes enviar la foto, la fecha o la letra de la persona y el arte se arma contigo, con todo el cuidado.'],
    ['É uma das minhas especialidades. Fala qual é o seu.', 'It’s one of my specialties. Tell me yours.', 'Es una de mis especialidades. Dime cuál es el tuyo.'],
    // ----- seção do tatuador (nova) -----
    ['Estilos que o Léo faz', 'Styles Léo tattoos', 'Estilos que hace Léo'],
    ['Passe o mouse ou role para ver os trabalhos', 'Hover or scroll to see the work', 'Pasa el mouse o desliza para ver los trabajos'],
    ['Trabalhos por estilo', 'Work by style', 'Trabajos por estilo'],
    ['Tatuagem fine line', 'Fine line tattoo', 'Tatuaje fine line'],
    ['Tatuagem realista', 'Realism tattoo', 'Tatuaje realista'],
    ['Tatuagem geek', 'Geek tattoo', 'Tatuaje geek'],
    ['Tatuagem colorida', 'Color tattoo', 'Tatuaje a color'],
    ['Tatuagem de homenagem', 'Memorial tattoo', 'Tatuaje de homenaje'],
  ];

  // ----- partes do corpo (balões e corpo 3D) -----
  // [inglês, espanhol, gênero em espanhol: m, f ou fp (feminino plural)]
  const PARTES = {
    'Braço': ['Arm', 'Brazo', 'm'], 'Antebraço': ['Forearm', 'Antebrazo', 'm'], 'Perna': ['Leg', 'Pierna', 'f'],
    'Costas': ['Back', 'Espalda', 'f'], 'Costela': ['Ribs', 'Costillas', 'fp'], 'Mão': ['Hand', 'Mano', 'f'],
    'Ombro': ['Shoulder', 'Hombro', 'm'], 'Bíceps': ['Biceps', 'Bíceps', 'm'], 'Tríceps': ['Triceps', 'Tríceps', 'm'],
    'Coxa': ['Thigh', 'Muslo', 'm'], 'Joelho': ['Knee', 'Rodilla', 'f'], 'Nádega': ['Buttock', 'Glúteo', 'm'],
    'Panturrilha': ['Calf', 'Pantorrilla', 'f'], 'Pé': ['Foot', 'Pie', 'm'], 'Peito': ['Chest', 'Pecho', 'm'],
    'Costelas': ['Ribs', 'Costillas', 'fp'], 'Abdômen': ['Abdomen', 'Abdomen', 'm'], 'Virilha': ['Groin', 'Ingle', 'f'],
    'Pescoço': ['Neck', 'Cuello', 'm'], 'Nuca': ['Back of the neck', 'Nuca', 'f'], 'Cabeça': ['Head', 'Cabeza', 'f'],
  };
  const DETALHES = {
    'parte da frente': ['front', 'parte delantera'], 'parte de trás': ['back', 'parte trasera'],
    'interna': ['inner', 'interna'], 'externa': ['outer', 'externa'],
    'parte de cima': ['upper', 'parte superior'], 'parte de baixo': ['lower', 'parte inferior'],
  };
  // "Antebraço direito (parte da frente)" -> { base, direito, detalhe }
  const lerParte = (nome) => {
    const m = /^(\S+)(?: (direito|direita|esquerdo|esquerda))?(?: \((.+)\))?$/.exec(nome);
    if (!m || !PARTES[m[1]] || (m[3] && !DETALHES[m[3]])) return null;
    return { p: PARTES[m[1]], lado: m[2] ? /^direit/.test(m[2]) : null, det: m[3] ? DETALHES[m[3]] : null };
  };
  const nomeParte = (nome, l) => {
    const r = lerParte(nome);
    if (!r) return null;
    if (l === 'en') {
      let t = r.p[0];
      if (r.lado !== null) t = (r.lado ? 'Right ' : 'Left ') + t.toLowerCase();
      if (r.det && (r.det[0] === 'upper' || r.det[0] === 'lower')) return (r.det[0] === 'upper' ? 'Upper ' : 'Lower ') + t.toLowerCase();
      return r.det ? `${t} (${r.det[0]})` : t;
    }
    let t = r.p[1];
    if (r.lado !== null) t += r.p[2] === 'm' ? (r.lado ? ' derecho' : ' izquierdo') : (r.lado ? ' derecha' : ' izquierda');
    return r.det ? `${t} (${r.det[1]})` : t;
  };

  const DIC = { en: new Map(), es: new Map() };
  TEXTOS.forEach(([pt, en, es]) => { DIC.en.set(pt, en); DIC.es.set(pt, es); });

  // textos que mudam (números, horário, nome do local)
  const REGRAS = [
    [/^\d+,\d+$/, (m, l) => (l === 'en' ? m[0].replace(',', '.') : m[0])],
    [/^Aberto agora · fecha às (\d+)h(\d+)$/, (m, l) => (l === 'en' ? `Open now · closes at ${m[1]}:${m[2]}` : `Abierto ahora · cierra a las ${m[1]}:${m[2]}`)],
    [/^(\d+) locais no corpo · editar$/, (m, l) => (l === 'en' ? `${m[1]} spots on the body · edit` : `${m[1]} lugares en el cuerpo · editar`)],
    [/^(.+) · editar$/, (m, l) => `${nomeParte(m[1], l) || m[1]} · ${l === 'en' ? 'edit' : 'editar'}`],
    [/^Usar esses (\d+) locais$/, (m, l) => (l === 'en' ? `Use these ${m[1]} spots` : `Usar estos ${m[1]} lugares`)],
    [/^Tirar (.+)$/, (m, l) => `${l === 'en' ? 'Remove' : 'Quitar'} ${nomeParte(m[1], l) || m[1]}`],
    [/^Trabalho (\d+) da (.+)$/, (m, l) => (l === 'en' ? `Work ${m[1]} by ${m[2]}` : `Trabajo ${m[1]} de ${m[2]}`)],
  ];

  // ----- idioma inicial: ?lang= no link, depois a escolha salva, depois o idioma do aparelho -----
  const valido = (l) => (l && IDIOMAS[l] ? l : null);
  const doAparelho = () => {
    const lista = navigator.languages && navigator.languages.length ? navigator.languages : [navigator.language || 'pt'];
    for (const item of lista) {
      const l = String(item).slice(0, 2).toLowerCase();
      if (IDIOMAS[l]) return l;
    }
    return 'en';
  };
  let salvo = null;
  try { salvo = localStorage.getItem('idioma'); } catch (e) { /* navegador sem armazenamento */ }
  const daUrl = valido(new URLSearchParams(location.search).get('lang'));
  let lang = daUrl || valido(salvo) || doAparelho();

  const traduzirTexto = (s, l = lang) => {
    if (l === 'pt' || !s) return s;
    const ini = s.match(/^\s*/)[0], fim = s.match(/\s*$/)[0];
    const miolo = s.trim();
    if (!miolo) return s;
    let t = DIC[l].get(miolo);
    if (t === undefined) {
      for (const [re, fn] of REGRAS) {
        const m = re.exec(miolo);
        if (m) { t = fn(m, l); break; }
      }
    }
    if (t === undefined) t = nomeParte(miolo, l);
    return t == null ? s : ini + t + fim;
  };

  // ----- mensagem do orçamento em inglês e espanhol (o português fica no main.js) -----
  const juntar = (itens, e) => (itens.length > 1 ? itens.slice(0, -1).join(', ') + ` ${e} ` + itens[itens.length - 1] : itens[0] || '');
  const fraseLocais = (locais, l) => {
    const conhecidos = locais.filter((n) => lerParte(n));
    const outro = locais.length > conhecidos.length;
    if (l === 'en') {
      const itens = conhecidos.map((n) => nomeParte(n, 'en').toLowerCase());
      if (outro) itens.push('somewhere else');
      return (conhecidos.length ? 'on my ' : '') + juntar(itens, 'and');
    }
    const art = { m: 'el', f: 'la', fp: 'las' };
    const itens = conhecidos.map((n) => `${art[lerParte(n).p[2]]} ${nomeParte(n, 'es').toLowerCase()}`);
    if (outro) itens.push('otro lugar');
    return 'en ' + juntar(itens, 'y');
  };
  const ESTILO = {
    en: { 'Fine line': 'fine line', 'Realismo': 'realism', 'Geek': 'geek', 'Colorido': 'color', 'Homenagem': 'memorial' },
    es: { 'Fine line': 'fine line', 'Realismo': 'realista', 'Geek': 'geek', 'Colorido': 'a color', 'Homenagem': 'de homenaje' },
  };
  const PIERCING = {
    en: { 'Orelha': 'an ear piercing', 'Nariz': 'a nose piercing', 'Lábio': 'a lip piercing', 'Umbigo': 'a belly button piercing' },
    es: { 'Orelha': 'un piercing en la oreja', 'Nariz': 'un piercing en la nariz', 'Lábio': 'un piercing en el labio', 'Umbigo': 'un piercing en el ombligo' },
  };
  const mensagem = ({ nome, estilo, locais, tamanho, piercing }) => {
    const l = lang, en = l === 'en';
    const termos = [];
    const naoSei = estilo === 'Ainda não sei';
    const est = estilo && !naoSei ? ESTILO[l][estilo] || estilo.toLowerCase() : '';
    let msg = en ? `Hi, ${nome}! I'd like a quote for a ${est ? est + ' ' : ''}tattoo` : `¡Hola, ${nome}! Quiero un presupuesto para un tatuaje${est ? ' ' + est : ''}`;
    if (est) termos.push({ campo: 'estilo', t: est });
    if (naoSei) {
      const t = en ? 'not sure about the style yet' : 'todavía no sé el estilo';
      msg += ` (${t})`;
      termos.push({ campo: 'estilo', t });
    }
    if (locais && locais.length) {
      const t = fraseLocais(locais, l);
      msg += ' ' + t;
      termos.push({ campo: 'local', t });
    }
    msg += '.';
    if (tamanho) {
      const tr = traduzirTexto(tamanho, l);
      const m = tr.match(/^(\S+) \((.+)\)$/);
      const t = m ? `${m[1].toLowerCase()} (${m[2]})` : tr.toLowerCase();
      msg += en ? ` Size: ${t}.` : ` Tamaño: ${t}.`;
      termos.push({ campo: 'tamanho', t });
    }
    if (piercing) {
      const t = PIERCING[l][piercing] || (en ? 'a piercing' : 'un piercing');
      msg += en ? ` I'd also like ${t}.` : ` También quiero hacerme ${t}.`;
      termos.push({ campo: 'piercing', t });
    }
    return { msg, termos };
  };

  // ----- aplica no documento -----
  // cada nó de texto guarda o original em português; o que o site escrever depois também é traduzido
  const PULAR = 'script, style, noscript, textarea, [data-sem-traducao]';
  const ATRIBUTOS = ['aria-label', 'alt', 'title', 'placeholder'];
  const original = new WeakMap(), escrito = new WeakMap();
  const attrOriginal = new WeakMap();

  const traduzirNo = (n) => {
    const p = n.parentElement;
    if (!p || p.closest(PULAR)) return;
    const atual = n.data;
    if (escrito.get(n) !== atual) original.set(n, atual); // texto novo vindo do site: é português
    const novo = traduzirTexto(original.get(n));
    escrito.set(n, novo);
    if (novo !== atual) n.data = novo;
  };
  const traduzirAttr = (el, nome) => {
    if (!el.hasAttribute(nome) || el.closest(PULAR)) return;
    let mapa = attrOriginal.get(el);
    if (!mapa) { mapa = {}; attrOriginal.set(el, mapa); }
    const atual = el.getAttribute(nome);
    const reg = mapa[nome] || (mapa[nome] = {});
    if (reg.escrito !== atual) reg.original = atual;
    const novo = traduzirTexto(reg.original);
    reg.escrito = novo;
    if (novo !== atual) el.setAttribute(nome, novo);
  };
  const percorrer = (raiz) => {
    if (raiz.nodeType === 3) { traduzirNo(raiz); return; }
    if (raiz.nodeType !== 1) return;
    const andar = document.createTreeWalker(raiz, NodeFilter.SHOW_TEXT);
    while (andar.nextNode()) traduzirNo(andar.currentNode);
    [raiz, ...raiz.querySelectorAll('[aria-label], [alt], [title], [placeholder]')].forEach((el) => ATRIBUTOS.forEach((a) => traduzirAttr(el, a)));
  };

  // links do WhatsApp com mensagem pronta (?text=)
  const linkOriginal = new WeakMap();
  const traduzirLinks = () => {
    document.querySelectorAll('a[href*="wa.me/"][href*="text="]').forEach((a) => {
      if (a.id === 'btnEnviarOrc') return; // o orçamento monta a própria mensagem
      if (!linkOriginal.has(a)) linkOriginal.set(a, a.href);
      const url = new URL(linkOriginal.get(a));
      const texto = url.searchParams.get('text');
      if (texto) { url.searchParams.set('text', traduzirTexto(texto)); a.href = url.href; }
    });
  };

  const titulo = document.title;
  const meta = document.querySelector('meta[name="description"]');
  const descricao = meta ? meta.content : '';

  const aplicar = () => {
    document.documentElement.lang = IDIOMAS[lang].html;
    document.title = traduzirTexto(titulo);
    if (meta) meta.content = traduzirTexto(descricao);
    percorrer(document.body);
    traduzirLinks();
    atualizarSeletor();
    document.dispatchEvent(new CustomEvent('idioma', { detail: lang }));
  };

  // ----- seletor com bandeiras -----
  let idFlag = 0;
  const BANDEIRAS = {
    pt: () => '<svg viewBox="0 0 28 20" aria-hidden="true"><rect width="28" height="20" fill="#229e45"/><path d="M14 2.6 25.4 10 14 17.4 2.6 10Z" fill="#f8d40a"/><circle cx="14" cy="10" r="4.6" fill="#1f3f99"/><path d="M9.5 9.2c3-.7 6.2-.2 9 1.4" stroke="#fff" stroke-width=".9" fill="none"/></svg>',
    en: () => {
      const id = 'bandUk' + idFlag++;
      return `<svg viewBox="0 0 60 30" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><clipPath id="${id}"><path d="M30 15h30v15zv15H0zH0V0zV0h30z"/></clipPath><path d="M0 0v30h60V0z" fill="#012169"/><path d="M0 0l60 30m0-30L0 30" stroke="#fff" stroke-width="6"/><path d="M0 0l60 30m0-30L0 30" clip-path="url(#${id})" stroke="#c8102e" stroke-width="4"/><path d="M30 0v30M0 15h60" stroke="#fff" stroke-width="10"/><path d="M30 0v30M0 15h60" stroke="#c8102e" stroke-width="6"/></svg>`;
    },
    es: () => '<svg viewBox="0 0 28 20" aria-hidden="true"><rect width="28" height="20" fill="#c60b1e"/><rect y="5" width="28" height="10" fill="#ffc400"/></svg>',
  };
  let seletor = null;
  const montarSeletor = () => {
    const lugar = document.querySelector('.topo__acoes');
    if (!lugar) return;
    seletor = document.createElement('div');
    seletor.className = 'idioma';
    seletor.setAttribute('data-sem-traducao', '');
    seletor.innerHTML = `
      <button type="button" class="idioma__atual" aria-haspopup="true" aria-expanded="false"></button>
      <div class="idioma__menu" role="menu">
        ${Object.keys(IDIOMAS).map((l) => `<button type="button" role="menuitemradio" data-lang="${l}" lang="${IDIOMAS[l].html}" aria-label="${IDIOMAS[l].nome}" title="${IDIOMAS[l].nome}">${BANDEIRAS[l]()}</button>`).join('')}
      </div>`;
    lugar.prepend(seletor);
    const btn = seletor.querySelector('.idioma__atual');
    const abrir = (sim) => { seletor.classList.toggle('aberto', sim); btn.setAttribute('aria-expanded', String(sim)); };
    btn.addEventListener('click', (e) => { e.stopPropagation(); abrir(!seletor.classList.contains('aberto')); });
    seletor.querySelectorAll('[data-lang]').forEach((b) => b.addEventListener('click', () => {
      abrir(false);
      trocar(b.dataset.lang);
      btn.focus();
    }));
    document.addEventListener('click', (e) => { if (!seletor.contains(e.target)) abrir(false); });
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape') abrir(false); });
    window.addEventListener('scroll', () => abrir(false), { passive: true });
  };
  function atualizarSeletor() {
    if (!seletor) return;
    const btn = seletor.querySelector('.idioma__atual');
    btn.innerHTML = BANDEIRAS[lang]() + '<i aria-hidden="true"></i>';
    const rotulo = { pt: 'Idioma: Português', en: 'Language: English', es: 'Idioma: Español' }[lang];
    btn.setAttribute('aria-label', rotulo);
    btn.title = rotulo;
    seletor.querySelectorAll('[data-lang]').forEach((b) => b.setAttribute('aria-checked', String(b.dataset.lang === lang)));
  }

  function trocar(l) {
    if (!IDIOMAS[l] || l === lang) return;
    lang = l;
    try { localStorage.setItem('idioma', l); } catch (e) { /* sem armazenamento */ }
    aplicar();
  }

  window.I18N = {
    get lang() { return lang; },
    trocar,
    t: (s) => traduzirTexto(s),
    mensagem,
  };

  const iniciar = () => {
    montarSeletor();
    aplicar();
    // tudo que o site escrever depois (botões, contadores, corpo 3D) passa pela tradução
    new MutationObserver((mudancas) => {
      if (lang === 'pt') return;
      mudancas.forEach((m) => {
        if (m.type === 'characterData') traduzirNo(m.target);
        else if (m.type === 'attributes') traduzirAttr(m.target, m.attributeName);
        else m.addedNodes.forEach(percorrer);
      });
    }).observe(document.body, { subtree: true, childList: true, characterData: true, attributes: true, attributeFilter: ATRIBUTOS });
  };
  // roda depois do main.js (os dois são "defer"): o main.js lê os balões ainda em português
  // (scripts "defer" rodam com a página em "interactive", antes do DOMContentLoaded)
  if (document.readyState === 'complete') iniciar();
  else document.addEventListener('DOMContentLoaded', iniciar);
})();
