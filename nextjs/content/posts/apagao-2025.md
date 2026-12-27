---
title: "Resiliência das comunicações durante o apagão de 2025"
publishedAt: "2025-05-22T23:41:01.149Z"
status: "published"
author:
  name: "João de Vasconcelos"
  picture: "https://avatars.githubusercontent.com/u/10943992?v=4"
coverImage: ""
---

Todos os autocarros da Carris Metropolitana estão equipados com um computador de bordo que publica informações em tempo real para os sistemas da TML. Com uma cadência de \~20 segundos, cada veículo envia *eventos* que contêm informações essenciais para monitorizar toda a operação — posição GPS, linha e viagem em execução, medições dos sensores de contagem de passageiros, quilometragem, eco-condução, entre outros. Estes dados podem ser explorados através do [site da CMetropolitana](https://carrismetropolitana.pt/vehicles) ou do [API aberto](https://api.carrismetropolitana.pt/).

Manter estes sistemas a funcionar bem é uma operação complexa que exige coordenação, capacidade técnica e muita manutenção. Quando todos os sistemas estão em funcionamento normal, que é a [maior parte do tempo](https://status.carrismetropolitana.pt/), o delay entre um evento ser gerado no veículo e ficar disponível no API é geralmente inferior a 3 segundos.

A rede da CMetropolitana abrange os [18 municípios](https://docs.carrismetropolitana.pt/covered-area) da área metropolitana de Lisboa, e sendo responsável pelo transporte urbano de 15 destes municípios, ficamos com uma cobertura muito densa dos movimentos dos autocarros na maior parte da região.

O [apagão](https://pt.wikipedia.org/wiki/Apag%C3%A3o_na_Pen%C3%ADnsula_Ib%C3%A9rica_em_2025) teve início às 11h33 do dia 28 de abril de 2025, uma segunda-feira, dia útil de período escolar. Ou seja, um dia completo com máxima oferta de transporte. Isto foi *"excelente"* porque todos os veículos estavam na rua em operação, a enviar as suas posições em tempo real, mesmo durante o período sem energia.

Para os eventos gerados nos veículos chegarem ao API em tempo real é necessário que exista cobertura de rede móvel no local onde o veículo está naquele momento. Parece algo trivial, mas durante o apagão conseguimos perceber, através destas posições GPS, o comportamento da enorme e complexa infraestrutura de telecomunicações que permeia toda a região de Lisboa.

Chegámos a várias conclusões:

- No geral, e tendo em conta o inesperado, a [maior parte](https://www.oni.pt/en/service-information/) dos serviços online manteve-se a funcionar sem restrições.
- Redundância geográfica é real — os nossos sistemas nunca seriam afetados pois estão alojados em datacenters na Alemanha.
- Nem todas as antenas são iguais.
- Existem diferentes prioridades no acesso à rede, em função do serviço contratado e da tipologia de utilização.

---

Na seguinte animação observamos o comportamento dos veículos ao longo de um dia normal. Aqui foi utilizada a segunda feira anterior ao apagado, XX de Abril 2025, desde as 04h00 da manhã até às 03h59 do dia seguinte.

(imagem)

Nesta, observamos o comportamento ao longo do dia 28. É bem claro a diferença na quantidade de posições à medida que se ultrapassa a hora do apagão.

(Imagem)

Imediatamente no momento em que a eletricidade é cortada, deixamos de receber posições para todos os veículos da Área 4 (Alsa Todi) durante uns 15 minutos. Não sei qual o exato motivo deste fenómeno. Poderá ter sido uma troca de operador de comunicações, uma falha nos data centers enquanto iniciam os geradores, ou então mesmo algo generalizado nas antenas.

Para mim, o mais curioso foi notar que existem zonas que nunca perdem cobertura de rede. Foi este o motivo pela qual quis explorar mais o tema.

Os operadores de transporte têm contratado um serviço de telecomunicações bastante robusto, que lhes permite funcionar em roaming de operador para garantir cobertura de rede móvel em pontos onde apenas um dos operadores está disponível. Ou seja, mesmo que o contrato seja com a NOS ou com a Vodafone, quando não existe cobertura os cartões conseguem utilizar a rede da MEO.

Há ainda uma característica que se tornou aparente com este evento, que é a priorização de determinados clientes ou utilizações. À medida que as baterias das antenas foi-se desgastando, estas entram numa espécie de modo baixo-consumo em que apenas comunicações prioritárias são transmitidas – equipas de emergência, polícia, e pelos vistos, os operadores da Área 1 (Viação Alvorada) e Área 2 (Rodoviária de Lisboa).

Isto é apenas um *achismo* meu, mas considero que esta é a principal razão pela qual continuamos a receber posições na margem norte durante o apagão, e na margem sul quase que desaparece tudo.

A tipologia das antenas também parecem ser um fator. Em zonas urbanas densas, e geralmente em infraestrutras de emergência, 

 Imagem dos veículos em modo normal

GIF da animação do blackout

Explicação do processo para construir as imagens

Links para os dados